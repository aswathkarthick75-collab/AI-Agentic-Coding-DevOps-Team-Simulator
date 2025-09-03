from dotenv import load_dotenv
from pydantic import BaseModel
import os
from tools import quality_tool, security_tool, performance_tool, save_tool, analyze_code_quality, check_security_vulnerabilities, analyze_performance
from datetime import datetime
import json

# Lazy imports for langchain & mistral so offline mode can work without the deps / API key
def _lazy_imports():
    from langchain_mistralai import ChatMistralAI  # type: ignore
    from langchain_core.prompts import ChatPromptTemplate  # type: ignore
    from langchain_core.output_parsers import PydanticOutputParser  # type: ignore
    from langchain.agents import create_tool_calling_agent, AgentExecutor  # type: ignore
    return ChatMistralAI, ChatPromptTemplate, PydanticOutputParser, create_tool_calling_agent, AgentExecutor

load_dotenv()

class CodeReviewResponse(BaseModel):
    code_snippet: str
    overall_score: int  # 1-10 rating
    quality_assessment: str
    security_assessment: str
    performance_assessment: str
    recommendations: list[str]
    critical_issues: list[str]
    tools_used: list[str]
    review_summary: str

_OFFLINE = os.getenv("OFFLINE_MODE", "0") == "1"
agent_executor = None  # public name for test patching
parser = None

def _ensure_agent():
    """Create the LLM agent lazily unless in offline mode."""
    global agent_executor, parser
    if _OFFLINE:
        return None, None
    if agent_executor is not None:
        return agent_executor, parser
    ChatMistralAI, ChatPromptTemplate, PydanticOutputParser, create_tool_calling_agent, AgentExecutor = _lazy_imports()
    llm = ChatMistralAI(
        model="mistral-large-latest",
        temperature=0.1,
        max_tokens=2000
    )
    parser = PydanticOutputParser(pydantic_object=CodeReviewResponse)
    prompt = ChatPromptTemplate.from_messages(
        [
            (
                "system",
                """
                You are an expert code reviewer with years of experience in software development.
                Your task is to thoroughly review code for:
                1. Code quality and maintainability
                2. Security vulnerabilities
                3. Performance issues
                4. Best practices adherence
                5. Documentation quality
                
                Provide constructive feedback with specific recommendations.
                Use the available tools to perform detailed analysis.
                Rate the code from 1-10 (10 being excellent).
                
                Be thorough but constructive in your feedback.
                Focus on actionable improvements.
                
                Format your response according to the schema below:
                {format_instructions}
                """,
            ),
            ("placeholder", "{chat_history}"),
            ("human", "Please review this code:\n\n{code_input}"),
            ("placeholder", "{agent_scratchpad}"),
        ]
    ).partial(format_instructions=parser.get_format_instructions())
    tools = [quality_tool, security_tool, performance_tool, save_tool]
    agent = create_tool_calling_agent(
        llm=llm,
        prompt=prompt,
        tools=tools
    )
    agent_executor = AgentExecutor(
        agent=agent,
        tools=tools,
        verbose=True,
        max_iterations=5,
        return_intermediate_steps=True
    )
    return agent_executor, parser

def review_code(code_input: str) -> CodeReviewResponse:
    """Review code and return structured results.

    If OFFLINE_MODE=1, perform a local heuristic analysis without calling the LLM.
    """
    if _OFFLINE:
        print("🛠  OFFLINE MODE: Using local heuristic analysis only.")
        quality = analyze_code_quality(code_input)
        security = check_security_vulnerabilities(code_input)
        performance = analyze_performance(code_input)
        recommendations = []
        if "docstring" in quality.lower():
            recommendations.append("Add missing docstrings for better maintainability")
        if "hardcoded" in security.lower():
            recommendations.append("Remove hardcoded secrets and use environment variables")
        if "nested loop" in performance.lower():
            recommendations.append("Consider optimizing nested loops")
        score = 7 - (1 if "hardcoded" in security.lower() else 0)
        return CodeReviewResponse(
            code_snippet=code_input[:200] + ("..." if len(code_input) > 200 else ""),
            overall_score=score,
            quality_assessment=quality.strip(),
            security_assessment=security.strip(),
            performance_assessment=performance.strip(),
            recommendations=recommendations or ["General improvements look minor"],
            critical_issues=["Potential security issues detected"] if "hardcoded" in security.lower() else [],
            tools_used=["local_quality", "local_security", "local_performance"],
            review_summary="Offline heuristic analysis completed"
        )
    # Online (LLM) path
    agent_executor, active_parser = _ensure_agent()
    try:
        print("🔍 Starting code review analysis...")
        print("=" * 60)
        raw_response = agent_executor.invoke({
            "code_input": code_input,
            "chat_history": []
        })
        output_text = raw_response.get("output", "")
        if active_parser and hasattr(active_parser, 'parse'):
            structured_response = active_parser.parse(output_text)
        else:
            # Fallback: try direct JSON -> Pydantic
            try:
                data = json.loads(output_text)
                structured_response = CodeReviewResponse(**data)
            except Exception:
                return CodeReviewResponse(
                    code_snippet=code_input[:200] + ("..." if len(code_input) > 200 else ""),
                    overall_score=6,
                    quality_assessment="Basic analysis completed (fallback parser)",
                    security_assessment="Not evaluated (fallback parser)",
                    performance_assessment="Not evaluated (fallback parser)",
                    recommendations=["Enable full environment for richer analysis"],
                    critical_issues=[],
                    tools_used=["fallback_parser"],
                    review_summary="Fallback parsing path used"
                )
        print("\n📊 Review Complete!")
        print(f"Overall Score: {structured_response.overall_score}/10")
        print(f"Critical Issues: {len(structured_response.critical_issues)}")
        return structured_response
    except Exception as e:
        print(f"❌ Error during code review: {e}")
        return CodeReviewResponse(
            code_snippet=code_input[:200] + ("..." if len(code_input) > 200 else ""),
            overall_score=5,
            quality_assessment="Unable to complete full analysis due to parsing error",
            security_assessment="Manual security review recommended",
            performance_assessment="Manual performance review recommended",
            recommendations=["Review code manually", "Check for syntax errors"],
            critical_issues=[f"Analysis error: {str(e)}"],
            tools_used=["error_handler"],
            review_summary="Code review completed with errors - manual review recommended"
        )

def main():
    """Main interactive loop for code review."""
    print("🤖 AI Code Review Agent")
    print("Powered by Mistral-7B-v0.3")
    print("=" * 40)
    
    while True:
        print("\nOptions:")
        print("1. Review code from input")
        print("2. Review code from file") 
        print("3. Exit")
        
        choice = input("\nSelect an option (1-3): ").strip()
        
        if choice == "1":
            print("\nPaste your code below (press Enter twice when done):")
            code_lines = []
            while True:
                line = input()
                if line == "" and len(code_lines) > 0 and code_lines[-1] == "":
                    break
                code_lines.append(line)
            
            code_input = "\n".join(code_lines[:-1])  # Remove last empty line
            
            if code_input.strip():
                review_result = review_code(code_input)
                print_review_results(review_result)
            else:
                print("❌ No code provided!")
                
        elif choice == "2":
            file_path = input("Enter file path: ").strip()
            try:
                with open(file_path, 'r', encoding='utf-8') as f:
                    code_input = f.read()
                
                review_result = review_code(code_input)
                print_review_results(review_result)
                
                # Auto-save review for file reviews
                save_filename = f"review_{os.path.basename(file_path)}_{datetime.now().strftime('%Y%m%d_%H%M%S')}.txt"
                save_tool.func(str(review_result), save_filename)
                
            except FileNotFoundError:
                print(f"❌ File not found: {file_path}")
            except Exception as e:
                print(f"❌ Error reading file: {e}")
                
        elif choice == "3":
            print("👋 Thank you for using AI Code Review Agent!")
            break
        else:
            print("❌ Invalid option. Please select 1, 2, or 3.")

def print_review_results(review: CodeReviewResponse):
    """Print formatted review results."""
    print("\n" + "="*60)
    print("📋 CODE REVIEW RESULTS")
    print("="*60)
    
    print(f"\n🎯 Overall Score: {review.overall_score}/10")
    
    if review.critical_issues:
        print(f"\n🚨 Critical Issues ({len(review.critical_issues)}):")
        for issue in review.critical_issues:
            print(f"   ⚠️  {issue}")
    
    print(f"\n📊 Quality Assessment:")
    print(f"   {review.quality_assessment}")
    
    print(f"\n🔒 Security Assessment:")
    print(f"   {review.security_assessment}")
    
    print(f"\n⚡ Performance Assessment:")
    print(f"   {review.performance_assessment}")
    
    if review.recommendations:
        print(f"\n💡 Recommendations ({len(review.recommendations)}):")
        for i, rec in enumerate(review.recommendations, 1):
            print(f"   {i}. {rec}")
    
    print(f"\n📝 Summary:")
    print(f"   {review.review_summary}")
    
    print(f"\n🔧 Tools Used: {', '.join(review.tools_used)}")
    print("="*60)

if __name__ == "__main__":
    main()
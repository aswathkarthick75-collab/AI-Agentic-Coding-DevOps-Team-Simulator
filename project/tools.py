try:
    from langchain.tools import Tool  # type: ignore
except ImportError:  # Lightweight fallback for offline/no-langchain environments
    class Tool:  # type: ignore
        def __init__(self, name: str, func, description: str = "") -> None:
            self.name = name
            self.func = func
            self.description = description
from datetime import datetime
import ast
import re
import os
from typing import Dict, List, Any

def analyze_code_quality(code: str, language: str = "python") -> str:
    """Analyze code quality and return detailed feedback."""
    issues = []
    suggestions = []
    
    # Basic code analysis
    lines = code.split('\n')
    total_lines = len(lines)
    blank_lines = sum(1 for line in lines if not line.strip())
    comment_lines = sum(1 for line in lines if line.strip().startswith('#'))
    
    # Check for Python-specific issues
    if language.lower() == "python":
        try:
            tree = ast.parse(code)
            
            # Check for function complexity
            for node in ast.walk(tree):
                if isinstance(node, ast.FunctionDef):
                    if len([n for n in ast.walk(node) if isinstance(n, ast.stmt)]) > 20:
                        issues.append(f"Function '{node.name}' is too complex (>20 statements)")
                
                # Check for missing docstrings
                if isinstance(node, (ast.FunctionDef, ast.ClassDef)):
                    if not ast.get_docstring(node):
                        suggestions.append(f"Add docstring to {type(node).__name__.lower()} '{node.name}'")
        
        except SyntaxError as e:
            issues.append(f"Syntax Error: {str(e)}")
    
    # General code quality checks
    if total_lines > 500:
        suggestions.append("Consider breaking this file into smaller modules")
    
    if comment_lines / total_lines < 0.1 and total_lines > 50:
        suggestions.append("Add more comments to improve code readability")
    
    # Check for long lines
    long_lines = [i+1 for i, line in enumerate(lines) if len(line) > 100]
    if long_lines:
        suggestions.append(f"Lines {long_lines[:5]} exceed 100 characters")
    
    # Check for TODO/FIXME comments
    todos = [i+1 for i, line in enumerate(lines) if 'TODO' in line.upper() or 'FIXME' in line.upper()]
    if todos:
        issues.append(f"Unresolved TODO/FIXME comments on lines: {todos}")
    
    result = f"""
Code Quality Analysis:
- Total Lines: {total_lines}
- Blank Lines: {blank_lines} ({blank_lines/total_lines*100:.1f}%)
- Comment Lines: {comment_lines} ({comment_lines/total_lines*100:.1f}%)

Issues Found ({len(issues)}):
{chr(10).join('- ' + issue for issue in issues) if issues else '- No critical issues found'}

Suggestions ({len(suggestions)}):
{chr(10).join('- ' + suggestion for suggestion in suggestions) if suggestions else '- Code looks good!'}
"""
    
    return result

def check_security_vulnerabilities(code: str, language: str = "python") -> str:
    """Check for common security vulnerabilities."""
    vulnerabilities = []
    
    # Common security patterns to check
    security_patterns = {
        'hardcoded_secrets': [r'password\s*=\s*["\'][^"\']+["\']', r'api_key\s*=\s*["\'][^"\']+["\']'],
        'sql_injection': [r'execute\([^)]*%[^)]*\)', r'cursor\.execute\([^)]*\+[^)]*\)'],
        'command_injection': [r'os\.system\([^)]*\+[^)]*\)', r'subprocess\.[^(]*\([^)]*shell\s*=\s*True[^)]*\)'],
        'unsafe_imports': [r'import\s+pickle', r'from\s+pickle\s+import', r'eval\s*\(', r'exec\s*\(']
    }
    
    for vuln_type, patterns in security_patterns.items():
        for pattern in patterns:
            if re.search(pattern, code, re.IGNORECASE):
                vulnerabilities.append(f"{vuln_type.replace('_', ' ').title()}: Potential {vuln_type} detected")
    
    # Check for missing input validation
    if language.lower() == "python":
        if 'input(' in code and 'validate' not in code.lower():
            vulnerabilities.append("Input Validation: Consider validating user inputs")
    
    result = f"""
Security Analysis:
- Vulnerabilities Found: {len(vulnerabilities)}

{chr(10).join('- ' + vuln for vuln in vulnerabilities) if vulnerabilities else '- No obvious security issues detected'}

Recommendations:
- Use environment variables for sensitive data
- Validate and sanitize all user inputs
- Use parameterized queries for database operations
- Avoid using eval() or exec() with user input
- Keep dependencies updated
"""
    
    return result

def analyze_performance(code: str, language: str = "python") -> str:
    """Analyze code for performance issues."""
    performance_issues = []
    optimizations = []
    
    lines = code.split('\n')
    
    # Check for common performance anti-patterns
    for i, line in enumerate(lines, 1):
        line_clean = line.strip().lower()
        
        # Check for nested loops
        if 'for' in line_clean and any('for' in lines[j].strip().lower() for j in range(i, min(i+10, len(lines)))):
            performance_issues.append(f"Line {i}: Potential nested loop - consider optimization")
        
        # Check for inefficient string concatenation
        if '+=' in line and 'str' in line_clean:
            optimizations.append(f"Line {i}: Use join() or f-strings instead of += for string concatenation")
        
        # Check for repeated function calls in loops
        if 'for' in line_clean and any(func in line for func in ['len(', 'range(', 'max(', 'min(']):
            optimizations.append(f"Line {i}: Consider caching function results outside loop")
    
    # Language-specific checks
    if language.lower() == "python":
        if 'import *' in code:
            performance_issues.append("Wildcard imports can slow down startup time")
        
        if re.search(r'\.append\([^)]+\)\s*\n.*for.*in', code, re.MULTILINE):
            optimizations.append("Consider using list comprehensions instead of append in loops")
    
    result = f"""
Performance Analysis:
- Issues Identified: {len(performance_issues)}
- Optimization Opportunities: {len(optimizations)}

Performance Issues:
{chr(10).join('- ' + issue for issue in performance_issues) if performance_issues else '- No performance issues detected'}

Optimization Suggestions:
{chr(10).join('- ' + opt for opt in optimizations) if optimizations else '- Code appears well-optimized'}

General Recommendations:
- Profile code with real data to identify bottlenecks
- Consider algorithmic complexity (Big O notation)
- Use appropriate data structures for your use case
- Cache expensive computations when possible
"""
    
    return result

def save_review_results(review_data: str, filename: str = None) -> str:
    """Save code review results to a file."""
    if not filename:
        timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        filename = f"code_review_{timestamp}.txt"
    
    # Create reviews directory if it doesn't exist
    os.makedirs("reviews", exist_ok=True)
    filepath = os.path.join("reviews", filename)
    
    timestamp = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    formatted_content = f"""
{'='*50}
CODE REVIEW REPORT
Generated: {timestamp}
{'='*50}

{review_data}

{'='*50}
End of Report
{'='*50}
"""
    
    with open(filepath, "w", encoding="utf-8") as f:
        f.write(formatted_content)
    
    return f"Review results saved to {filepath}"

# Create tools for the agent
quality_tool = Tool(
    name="analyze_code_quality",
    func=lambda code: analyze_code_quality(code),
    description="Analyze code quality, structure, and maintainability. Input should be the code to analyze."
)

security_tool = Tool(
    name="check_security",
    func=lambda code: check_security_vulnerabilities(code),
    description="Check code for security vulnerabilities and potential risks. Input should be the code to analyze."
)

performance_tool = Tool(
    name="analyze_performance", 
    func=lambda code: analyze_performance(code),
    description="Analyze code performance and suggest optimizations. Input should be the code to analyze."
)

save_tool = Tool(
    name="save_review",
    func=save_review_results,
    description="Save the complete code review results to a file. Input should be the review content to save."
)
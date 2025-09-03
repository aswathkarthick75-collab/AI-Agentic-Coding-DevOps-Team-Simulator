# AI Code Review Agent

An intelligent code review agent powered by Mistral-7B-v0.3 that provides comprehensive analysis of your code including quality, security, and performance assessments.

## Features

- **Comprehensive Code Analysis**: Quality, security, and performance reviews
- **Multi-language Support**: Python, JavaScript, TypeScript, Java, C++, and more
- **Structured Output**: Detailed reports with actionable recommendations
- **Security Scanning**: Detects common vulnerabilities and security risks
- **Performance Analysis**: Identifies bottlenecks and optimization opportunities
- **Automated Reporting**: Save review results to files
- **Interactive CLI**: Easy-to-use command-line interface

## Setup

1. Install dependencies:
```bash
pip install -r requirements.txt
```

2. Configure environment variables in `.env`:
```
MISTRAL_API_KEY=your_mistral_api_key_here
```

3. Run the agent:
```bash
python main.py
```

## Usage

### Interactive Mode
Run `python main.py` and choose from:
- Review code from direct input
- Review code from file
- Exit

### Programmatic Usage
```python
from main import review_code

code = '''
def example_function():
    return "Hello World"
'''

review_result = review_code(code)
print(review_result.overall_score)
```

## Code Review Criteria

### Quality Assessment (1-10)
- Code structure and organization
- Naming conventions
- Documentation quality
- Maintainability
- Error handling

### Security Assessment
- Hardcoded secrets detection
- SQL injection vulnerabilities
- Command injection risks
- Input validation issues
- Unsafe imports

### Performance Assessment
- Algorithmic complexity
- Memory usage patterns
- Inefficient operations
- Optimization opportunities

## Output Structure

```python
{
    "code_snippet": "...",
    "overall_score": 8,
    "quality_assessment": "...",
    "security_assessment": "...", 
    "performance_assessment": "...",
    "recommendations": [...],
    "critical_issues": [...],
    "tools_used": [...],
    "review_summary": "..."
}
```

## Testing

Run tests with:
```bash
python test.py
```

## Review Reports

All review results are automatically saved to the `reviews/` directory with timestamps for future reference.
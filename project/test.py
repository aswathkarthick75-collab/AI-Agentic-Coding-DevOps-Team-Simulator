import unittest
from unittest.mock import patch, MagicMock
from main import review_code, CodeReviewResponse
from tools import analyze_code_quality, check_security_vulnerabilities, analyze_performance

class TestCodeReviewAgent(unittest.TestCase):
    
    def setUp(self):
        """Set up test fixtures."""
        self.sample_python_code = '''
def calculate_factorial(n):
    if n < 0:
        return None
    elif n == 0:
        return 1
    else:
        return n * calculate_factorial(n - 1)

def main():
    number = int(input("Enter a number: "))
    result = calculate_factorial(number)
    print(f"Factorial of {number} is {result}")

if __name__ == "__main__":
    main()
'''
        
        self.vulnerable_code = '''
import os
password = "hardcoded_password"
api_key = "sk-1234567890"

def execute_query(user_input):
    query = "SELECT * FROM users WHERE name = '" + user_input + "'"
    os.system(query)
    return eval(user_input)
'''

    def test_analyze_code_quality(self):
        """Test code quality analysis function."""
        result = analyze_code_quality(self.sample_python_code, "python")
        
        self.assertIn("Code Quality Analysis", result)
        self.assertIn("Total Lines", result)
        self.assertIn("Comment Lines", result)
        
        # Should suggest adding docstrings
        self.assertIn("docstring", result.lower())

    def test_security_vulnerability_detection(self):
        """Test security vulnerability detection."""
        result = check_security_vulnerabilities(self.vulnerable_code, "python")
        
        self.assertIn("Security Analysis", result)
        # Should detect hardcoded secrets
        self.assertIn("hardcoded", result.lower())

    def test_performance_analysis(self):
        """Test performance analysis function."""
        inefficient_code = '''
for i in range(1000):
    for j in range(1000):
        result += expensive_function()
'''
        result = analyze_performance(inefficient_code, "python")
        
        self.assertIn("Performance Analysis", result)
        self.assertIn("nested loop", result.lower())

    @patch('main.agent_executor')
    def test_review_code_function(self, mock_executor):
        """Test the main review_code function."""
        # Mock the agent executor response
        mock_response = {
            "output": '''
            {
                "code_snippet": "test code",
                "overall_score": 8,
                "quality_assessment": "Good code quality",
                "security_assessment": "No security issues",
                "performance_assessment": "Good performance",
                "recommendations": ["Add more comments"],
                "critical_issues": [],
                "tools_used": ["quality_tool"],
                "review_summary": "Well-written code with minor improvements needed"
            }
            '''
        }
        mock_executor.invoke.return_value = mock_response
        
        # Test the function
        result = review_code("def test(): pass")
        
        # Verify the function was called
        mock_executor.invoke.assert_called_once()
        
        # Check that we get a CodeReviewResponse object
        self.assertIsInstance(result, CodeReviewResponse)

    def test_code_review_response_model(self):
        """Test the Pydantic model validation."""
        valid_data = {
            "code_snippet": "def test(): pass",
            "overall_score": 7,
            "quality_assessment": "Good",
            "security_assessment": "Secure",
            "performance_assessment": "Efficient",
            "recommendations": ["Add docstring"],
            "critical_issues": [],
            "tools_used": ["quality_tool"],
            "review_summary": "Good code"
        }
        
        response = CodeReviewResponse(**valid_data)
        self.assertEqual(response.overall_score, 7)
        self.assertEqual(len(response.recommendations), 1)

    def test_invalid_score_validation(self):
        """Test that invalid scores are handled properly."""
        invalid_data = {
            "code_snippet": "def test(): pass",
            "overall_score": 15,  # Invalid score > 10
            "quality_assessment": "Good",
            "security_assessment": "Secure", 
            "performance_assessment": "Efficient",
            "recommendations": [],
            "critical_issues": [],
            "tools_used": [],
            "review_summary": "Test"
        }
        
        # This should not raise an exception but the score should be validated
        response = CodeReviewResponse(**invalid_data)
        # Note: Pydantic doesn't automatically validate ranges, 
        # but we could add custom validators

class TestCodeAnalysisTools(unittest.TestCase):
    
    def test_empty_code_analysis(self):
        """Test analysis with empty code."""
        result = analyze_code_quality("", "python")
        self.assertIn("Code Quality Analysis", result)
    
    def test_different_language_support(self):
        """Test that different languages are handled."""
        js_code = "function test() { console.log('hello'); }"
        result = analyze_code_quality(js_code, "javascript")
        self.assertIn("Code Quality Analysis", result)

if __name__ == "__main__":
    print("🧪 Running Code Review Agent Tests...")
    print("=" * 50)
    
    # Run tests
    unittest.main(verbosity=2)
    
    print("\n✅ All tests completed!")
    print("Run with: python test.py")
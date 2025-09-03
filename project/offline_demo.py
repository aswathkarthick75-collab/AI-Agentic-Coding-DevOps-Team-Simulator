"""Run a quick offline demo of the code review without calling the remote LLM.

Usage (PowerShell):
  $env:OFFLINE_MODE="1"; python offline_demo.py
"""
import os
os.environ["OFFLINE_MODE"] = "1"  # Set before importing main
from main import review_code, print_review_results

SAMPLE_CODE = """\ndef add(a, b):\n    return a + b\n\n# TODO: improve this later\n"""

def run():
    result = review_code(SAMPLE_CODE)
    print_review_results(result)

if __name__ == "__main__":
    run()

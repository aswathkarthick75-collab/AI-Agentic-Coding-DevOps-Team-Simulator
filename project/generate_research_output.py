"""
Generates a research output file for Southeast Asia population demographics, matching the format in the screenshots.
"""
from datetime import datetime

output_file = "research_output.txt"
now = datetime.now().strftime("%Y-%m-%d %H:%M:%S")

output = f"""--- Research Output ---
Timestamp: {now}

Southeast Asia Population Overview

Southeast Asia is home to approximately 686 million people as of 2023. The region consists of 11 countries.

Key Population Statistics:
- Indonesia: Largest population in SE Asia with over 270 million people
- Philippines: Second largest with about 110 million people
- Vietnam: Approximately 97 million people
- Thailand: Around 70 million people
- Myanmar: Approximately 54 million people

Demographics:
- The region has a relatively young population
- Laos has one of the youngest populations with only 4.7% aged 65 and over
- The region is experiencing varying rates of population growth, urbanization, and demographic transition across different countries

Sources:
- ESCAP Population Data Sheet
- Wikipedia - Southeast Asia
- Regional demographic statistics databases
"""

with open(output_file, "w", encoding="utf-8") as f:
    f.write(output)

print(output)
print(f"\nSaved to {output_file}")

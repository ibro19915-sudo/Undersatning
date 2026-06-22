"""
PSEUDOCODE

1. Ask the user for today's temperature.
2. Convert the answer to a number.
3. Decide if it is hot or cold.
4. Print the result.
"""
temperature = int(input("Enter today's temperature: "))

if temperature >= 30:
    print("Today is hot.")
else:
    print("Today is cold.")

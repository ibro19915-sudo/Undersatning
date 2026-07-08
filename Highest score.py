students = [
    {"name": "Ali" , "score": 85},
    {"name": "ahmed", "score": 92},
    {"name": "Sara", "score": 88},
]

highest_student = students[0]

for student in students:
    if student["score"] > highest_student["score"]:
        highest_student = student


print(
    f'Highest Score: {highest_student["name"]} '
    f'with {highest_student["score"]}'
)
students = [
    {"name": "Ali", "class": 9},
    {"name": "Ahmed", "class": 10},
    {"name": "Sara", "class": 9},
    {"name": "Ayesha", "class": 11},
    {"name": "Bilal", "class": 12},
    {"name": "Fatima", "class": 10}
]

counts = {
    9: 0,
    10: 0,
    11: 0,
    12: 0
}

for student in students:
    counts[student["class"]] += 1

for class_number in counts:
    print(f"Class {class_number}: {counts[class_number]} students")
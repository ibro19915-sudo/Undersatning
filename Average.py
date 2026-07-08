def average_score(scores):
    total = 0

    for score in scores:
        total += score

    return total / len(scores)


scores = [85, 90, 78, 92, 88]
average = average_score(scores)

print(f"Average: {average}")
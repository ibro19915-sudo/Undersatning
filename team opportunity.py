cricketers = [
    {"name": "Babar", "score": 95},
    {"name": "Rizwan", "score": 87},
    {"name": "Hasan", "score": 72},
    {"name": "Shaheen", "score": 65}
]

def qualifies(player):
    return player["score"] >= 80

for player in cricketers:
    if qualifies(player):
        print(player["name"])
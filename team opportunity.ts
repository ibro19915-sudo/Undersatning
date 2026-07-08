const cricketers = [
    { name: "Babar", score: 95 },
    { name: "Rizwan", score: 87 },
    { name: "Hasan", score: 72 },
    { name: "Shaheen", score: 65 }
];

function qualifies(player: { name: string; score: number }): boolean {
    return player.score >= 80;
}

for (const player of cricketers) {
    if (qualifies(player)) {
        console.log(player.name);
    }
}
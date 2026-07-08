function averageScore(scores: number[]): number {
    let total = 0;

    for (const score of scores) {
        total += score;
    }

    return total / scores.length;
}

const scores = [85, 90, 78, 92, 88];
const average = averageScore(scores);

console.log(`Average: ${average}`);
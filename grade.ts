function getGrade(score : number): string {
    if (score >= 90) {
        return "A";

    } else if (score >= 80) {
          return "B";
         
    } else if (score >= 70) {
        return "C";
    } else if (score >= 60) {
        return "D";
    } else {
        return "F";
    }
}

const score = 85;
const grade = getGrade(score);

console.log(`Grade: ${grade}`);
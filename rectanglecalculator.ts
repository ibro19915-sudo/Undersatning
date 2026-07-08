function rectangleArea(rectLength: number, rectWidth: number): number {
    return rectLength * rectWidth;
}

const rectLength = 5;
const rectWidth = 8;
const area = rectangleArea(rectLength, rectWidth);

console.log(`Area: ${area}`);
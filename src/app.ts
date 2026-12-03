import { createReadStream } from "node:fs";
import { createInterface } from "node:readline";

// Frequency counter for the appearence of numbers in the input file
export function createFrequencyCounter(arr: any[]): Record<string, number> {
    const frequencyCounter: Record<string, number> = {};

    for (const element of arr) {
      /* 
        If the element is not in the frequencyCounter,
        add it with a count of 1. Otherwise, increment the count.
      */
      frequencyCounter[element] = (frequencyCounter[element] || 0) + 1;
    }

    return frequencyCounter;
  }

export async function main(): Promise<string[]> {
    const reader = createInterface({
        input: createReadStream("./day01/input01.txt", "utf8"),
        crlfDelay: Infinity,
    });
    const lines: string[] = [];

    for await (const line of reader) {
        lines.push(line);
        console.log(line);
    }

    const counter = createFrequencyCounter(lines);
    console.log(counter);
    const start = 0;
    const end = 3;
    // Result first star
    const sorted = Object.entries(counter)
    .sort((a, b) => b[1] - a[1])
    .slice(start, end)
    .map(([name]) => name);
    const numbers = sorted.map(Number);
    console.log(numbers);
    var res = 1;
    for (var num of numbers) {
      res = res*num
     console.log(res)
    }
    // Result second star
    const star2 = Object.entries(counter)
    .sort((a, b) => a[1] - b[1])
    .slice(start, end)
    .map(([name]) => name);
    const invers = star2.map(Number);
    console.log(invers);
    var res2 = 1;
    for (var num of invers) {
      res2 = res2*num
     console.log(res2)
    }
    

    /*
    const product = Object.values(sorted)
    .slice(start, end)
    .reduce((result, value) => result * value, 1);
    console.log(product); // 3 * 4 = 12
    */
    // The lines remain available here for further processing.
    return lines;
    
    
}

main().catch((error: unknown) => {
    console.error("Could not read the text file:", error);
    process.exitCode = 1;
});

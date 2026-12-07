import { createReadStream } from "node:fs";
import { createInterface } from "node:readline";


export async function main(): Promise<string[][]> {
  const reader = createInterface({
    input: createReadStream("./day03/exampleinput03.txt", "utf8"),
    crlfDelay: Infinity,
  });
  const grid: string[][] = [];

  for await (const line of reader) {
    grid.push([...line]);
  }
  
  console.log(grid[0]?.[1])
  console.log(grid.length)
  var squares = 0;

  for (let i=0; i<grid.length; i++) {
    for (let j=0; j<grid.length; j++) {
      if (grid[i]?.[j] === "#") {
        console.log("At point:", i, j)
      } 
    }
  }



  // The lines remain available here for further processing.
  return grid;   
}

main().catch((error: unknown) => {
    console.error("Could not read the text file:", error);
    process.exitCode = 1;
});

import { createReadStream } from "node:fs";
import { createInterface } from "node:readline";


export async function main(): Promise<string[][]> {
  const reader = createInterface({
    input: createReadStream("./day03/input03.txt", "utf8"),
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
        for (let k=i+1; k<grid.length; k++) {
          const dist = k - i;
          if (grid[k]?.[j] === "#" && grid[i]?.[j+dist] === "#" && grid[k]?.[j+dist] === "#") {
            console.log(i, j, k)
            squares = squares + 1;
          }
        }
      } 
    }
    console.log("Found in row", i,"squares", squares);
  }
  // star 2
  for (let i=0; i<grid.length; i++) {
    for (let j=0; j<grid.length; j++) {
      if (grid[i]?.[j] === "#") {
        for (let k=i+1; k<grid.length; k++) {
          const dist_x = k - i;
          for (let l=j+1; l<grid.length; l++) {
            const dist_y = l-j;
            if (grid[k]?.[l] === "#" && grid[i-dist_y]?.[j+dist_x] === "#" && grid[i-dist_y+dist_x]?.[j+dist_x+dist_y] === "#") {
              console.log(i, j, k)
              squares = squares + 1;
            }
          }
        }
      } 
    }
    console.log("Found in row", i,"squares", squares);
  }



  // The lines remain available here for further processing.
  return grid;   
}

main().catch((error: unknown) => {
    console.error("Could not read the text file:", error);
    process.exitCode = 1;
});

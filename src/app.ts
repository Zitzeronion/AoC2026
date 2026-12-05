import { createReadStream } from "node:fs";
import { createInterface } from "node:readline";


export async function main(): Promise<string[]> {
  const reader = createInterface({
    input: createReadStream("./day02/input02.txt", "utf8"),
    crlfDelay: Infinity,
  });
  const lines: string[] = [];

  for await (const line of reader) {
    lines.push(line);
    console.log(line);
  }
  // Path to follow
  // const path = "obbvb"
  // const path = "roygbv"
  // const path = "vbgyor"
  // const path = "vvvvvv"
  

  const program = lines[0] ?? "";
  const colors = "roygbv";
  const repeated = colors.repeat(100000)
  var curr_pos = 0;
  //console.log(path)
  for (const way of program) {
    const waypoint = repeated.slice(curr_pos).indexOf(way)
    if (waypoint === 0) {
      const nextpoint = repeated.slice(curr_pos).indexOf(way, 2) 
      curr_pos = curr_pos + nextpoint
    } else {
      curr_pos = curr_pos + waypoint
    }
    console.log(way, curr_pos, waypoint)
  }

    // The lines remain available here for further processing.
    return lines;   
}

main().catch((error: unknown) => {
    console.error("Could not read the text file:", error);
    process.exitCode = 1;
});

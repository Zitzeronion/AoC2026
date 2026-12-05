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
  
  console.log("For start 1")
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

  console.log("For star 2")
  const order = "rvbgyo"
  const sorted = [...program] 
    .sort((a, b) => order.indexOf(a) - order.indexOf(b))
    .join("");

  console.log(sorted);

  const counts: Record<string, number> = {};
  for (const char of sorted) {
    counts[char] = (counts[char] ?? 0) + 1;
  }
  console.log(counts)
  const reds = counts["r"];
  const orgs = counts["o"];
  const yels = counts["y"];
  const gres = counts["g"];
  const blus = counts["b"];
  const vils = counts["v"];
  // All reds with distance 6 to each other
  var distance = (reds ?? 0) * 6;
  // All violetts with distance 6 to each other but the first one is one short r - v
  distance = distance + (vils ?? 0) * 6 - 1; 
  // All blues - none in my input
  // All greens but with 2 short, because v - g is distance 4
  distance = distance + (gres ?? 0) * 6 - 2;
  // All yellows
  distance = distance + (yels ?? 0) * 6 - 1;
  // All oranges
  distance = distance + (orgs ?? 0) * 6 - 1; 

  console.log(distance)
  
    // The lines remain available here for further processing.
    return lines;   
}

main().catch((error: unknown) => {
    console.error("Could not read the text file:", error);
    process.exitCode = 1;
});

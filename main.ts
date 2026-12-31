import { mkdirSync, writeFileSync } from "node:fs";

mkdirSync("/output", { recursive: true });
// write the word-for-word stamped series text
const series = "\"The Slip Under the Lamp\", show no. 782, written for my person. 1 episode, one a day.\n1 EYELET. At 6:12 the night clerk stamped the last return and found one card that was not a book: a paper slip that said only KEEP THE LAMP ON. The library rule said every slip goes back on the shelf by morning. The clerk slid it under the green lamp anyway, and the lamp stayed lit after the switch was off. Outside, a reader who had left an hour ago knocked once and held up an empty hand. The clerk could open the door, or turn the lamp off and file the slip.\nNext? A: Open the door and give the reader the lit slip. B: Turn the lamp off and file the slip before morning. (not chosen yet)\nThe Viewer: The lamp stayed lit with the switch off, and the reader's hand was empty. 59 points.";
writeFileSync("/output/entry.txt", series);

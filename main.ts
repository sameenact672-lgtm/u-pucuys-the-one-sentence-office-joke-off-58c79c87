import { mkdirSync, writeFileSync } from "node:fs";

const officeJoke =
  "Our office printer only jams when it senses urgency, which makes it the most emotionally intelligent member of the team.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", officeJoke);
console.log(officeJoke);

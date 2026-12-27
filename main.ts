const fs = require("fs");
const name = fs.readdirSync("/input")[0];
const text = fs.readFileSync("/input/" + name, "utf8");
const lines = text.split("\n");
lines.pop();
const result = lines.map(function (line) {
  const chars = Array.from(line);
  for (let i = 0; i + 1 < chars.length; i += 2) {
    const temp = chars[i];
    chars[i] = chars[i + 1];
    chars[i + 1] = temp;
  }
  return chars.join("");
});
fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/" + name.replace(/\.in$/, ".out"), result.join("\n") + "\n");

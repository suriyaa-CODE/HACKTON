import fs from "fs";

// Read the offline HTML file you saved from Wikipedia
const html = fs.readFileSync("tcs.html", "utf-8");

// Write it to website.html (pipeline input)
fs.writeFileSync("website.html", html);

console.log("✅ Offline HTML loaded successfully");

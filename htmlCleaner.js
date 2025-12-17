import fs from "fs";

// Read raw HTML
const html = fs.readFileSync("website.html", "utf-8");

// Remove scripts & styles
let clean = html
  .replace(/<script[\s\S]*?<\/script>/gi, "")
  .replace(/<style[\s\S]*?<\/style>/gi, "");

// Remove HTML tags
clean = clean.replace(/<\/?[^>]+(>|$)/g, "");

// Decode common entities
clean = clean
  .replace(/&nbsp;/g, " ")
  .replace(/&amp;/g, "&")
  .replace(/&quot;/g, "\"")
  .replace(/&#39;/g, "'");

// Normalize whitespace
clean = clean.replace(/\s+/g, " ").trim();

// Save cleaned text
fs.writeFileSync("cleanText.txt", clean);

console.log("✅ HTML cleaned successfully → cleanText.txt");

import fs from "fs";

// Read cleaned website text
const cleanText = fs.readFileSync("cleanText.txt", "utf-8");

// LLM prompt (STRICT JSON)
const prompt = `
You are a Company Intelligence Extraction Agent.

From the text below, extract structured company information.
Return ONLY valid JSON. No explanation. No markdown.

If information is missing, use empty strings or empty arrays. 

JSON format:
{
  "company": {
    "name": "",
    "industry": "",
    "subIndustry": "",
    "description": ""
  },
  "products": [],
  "locations": {
    "headquarters": "",
    "offices": []
  },
  "people": [],
  "technologies": []
}

TEXT:
${cleanText.slice(0, 12000)}
`;

async function extractCompanyData() {
  const response = await fetch("http://localhost:11434/api/generate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "llama3",
      prompt,
      stream: false
    })
  });

  const data = await response.json();

  try {
    const json = JSON.parse(data.response);
    fs.writeFileSync("company.json", JSON.stringify(json, null, 2));
    console.log("✅ Company intelligence extracted → company.json");
  } catch (err) {
    console.error("❌ Failed to parse JSON from LLM");
    console.log(data.response);
  }
}

extractCompanyData();

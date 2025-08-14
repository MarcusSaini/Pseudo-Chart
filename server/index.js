const express = require("express");
const multer = require("multer");
const fs = require("fs");
const pdfParse = require("pdf-parse");
const cors = require("cors");

const app = express();
app.use(cors());
const upload = multer({ dest: "uploads/" });

const medicalTerms = [
  "Hemoglobin", "RBC", "WBC", "Platelet", "MCV", "MCH", "MCHC", "RDW",
  "ESR", "Neutrophils", "Lymphocytes", "Monocytes", "Basophils", "Eosinophils",
  "Cholesterol", "Triglyceride", "HDL", "LDL", "VLDL", "Glucose", "Blood Sugar",
  "HbA1c", "TSH", "T3", "T4", "Vitamin", "Calcium", "Uric Acid", "Urea",
  "Creatinine", "Bilirubin", "SGPT", "SGOT", "Sodium", "Potassium", "Chloride",
  "Iron", "TIBC", "Transferrin", "Albumin", "Globulin", "A/G Ratio", "PSA", "IgE"
];


+ app.post("/upload", upload.single("pdf"), async (req, res) => {
  const file = req.file;

  if (!file) return res.status(400).json({ error: "No file uploaded" });

  try {
    const dataBuffer = fs.readFileSync(file.path);
    const data = await pdfParse(dataBuffer);
    const rawText = data.text;
    const raw = extractKeyValuePairs(rawText);
    const filtered = filterMedicalOnly(raw);
    console.log("-----------------keyValue------------------------", JSON.stringify(filtered, null, 2));
    res.json(filtered);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

function extractKeyValuePairs(text) {
  const lines = text.split("\n").map(line => line.trim()).filter(Boolean);
  const result = {};
  const blacklistKeywords = [
    "Page", "Report", "DOB", "Name", "Rack", "Physician",
    "ID:", "Run Number", "Tube", "Analysis Performed",
    "Generated", "Injection Number", "Date", "Unknown",
    "---", "Total Area", "Live", "Graph", "Specimen",
    "Non Reactive", "Reactive"
  ];

  let lastKey = null;

  lines.forEach((line, idx) => {
    // Skip blacklisted metadata
    if (blacklistKeywords.some(bad => line.includes(bad))) return;

    // Remove unwanted trailing stuff
    line = line.replace(/[^a-zA-Z0-9%()\/<>=.\s-]+/g, "").trim();

    // Match things like "Hemoglobin (g/dL) 16.5"
    const match = line.match(/^(.+?)[\s:]+([<>]?\d+(\.\d+)?)(\s|$)/);
    if (match) {
      let key = match[1].trim();
      let value = match[2].trim();

      // Skip clearly malformed keys
      if (key.length < 3 || key.length > 60 || /\d{4}/.test(key)) return;

      // Normalize some known terms (optional cleanup)
      key = key.replace(/H|L|HI|LO|HIG|LOW|High|Low/g, "").trim();

      // Final validation
      if (key && value && !result[key]) {
        result[key] = value;
        lastKey = null;
      }
    } else {
      // If line is just a number or value, assume continuation of lastKey
      if (/^[<>]?\d+(\.\d+)?$/.test(line) && lastKey) {
        result[lastKey] = line;
        lastKey = null;
      } else {
        lastKey = line; // Might be a key, wait for next line
      }
    }
  });

  return result;
}

//extra clean
function isMedicalTerm(key) {
  return medicalTerms.some(term => key.toLowerCase().includes(term.toLowerCase()));
}

function filterMedicalOnly(rawResult) {
  const clean = {};
  for (const key in rawResult) {
    if (isMedicalTerm(key)) {
      clean[key] = rawResult[key];
    }
  }
  return clean;
}




app.listen(5000, () => {
  console.log("Server started on http://localhost:5000");
});

#!/usr/bin/env node
/**
 * Manual Goal Addition Script
 *
 * Quickly add a new goal without the full API setup.
 *
 * Usage:
 *   node scripts/add-goal.js --club "Al Nassr" --opponent "Al Hilal" --date "2026-07-05" --minute 62 --result "2-1" --type "penalty"
 *
 * Or run interactively:
 *   node scripts/add-goal.js
 */

const fs = require("fs");
const path = require("path");

const GOALS_DIR = path.join(__dirname, "..", "data", "goals");
const ERAS_FILE = path.join(__dirname, "..", "data", "eras.ts");
const RECORDS_FILE = path.join(__dirname, "..", "data", "records.ts");

// Parse command line arguments
function parseArgs() {
  const args = process.argv.slice(2);
  const params = {};

  for (let i = 0; i < args.length; i += 2) {
    const key = args[i].replace("--", "");
    params[key] = args[i + 1];
  }

  return params;
}

// Get highest goal ID
function getHighestGoalId() {
  let highestId = 0;
  const files = ["index.ts", "other-eras.ts", "real-madrid-late.ts"];

  for (const file of files) {
    const filePath = path.join(GOALS_DIR, file);
    if (fs.existsSync(filePath)) {
      const content = fs.readFileSync(filePath, "utf8");
      const matches = [...content.matchAll(/\{\s*id:\s*(\d+)/g)];
      for (const match of matches) {
        const id = parseInt(match[1]);
        if (id > highestId) highestId = id;
      }
    }
  }

  return highestId;
}

// Count goals by club
function countGoalsByClub() {
  const counts = {};
  const files = ["index.ts", "other-eras.ts", "real-madrid-late.ts"];

  for (const file of files) {
    const filePath = path.join(GOALS_DIR, file);
    if (fs.existsSync(filePath)) {
      const content = fs.readFileSync(filePath, "utf8");
      const matches = [...content.matchAll(/club:\s*"([^"]+)"/g)];
      for (const match of matches) {
        const club = match[1];
        counts[club] = (counts[club] || 0) + 1;
      }
    }
  }

  return counts;
}

// Add goal to data file
function addGoal(goalData) {
  const highestId = getHighestGoalId();
  const newId = highestId + 1;

  const goalEntry = `  { id: ${newId}, date: "${goalData.date}", minute: ${goalData.minute || 0}, opponent: "${goalData.opponent}", competition: "${goalData.competition || "Saudi Pro League"}", season: "${goalData.season || new Date().getFullYear()}", club: "${goalData.club}", homeAway: "${goalData.homeAway || "home"}", matchResult: "${goalData.matchResult || "0-0"}", goalType: "${goalData.goalType || "right-foot"}", bodyPart: "${goalData.bodyPart || "foot"}"${goalData.description ? `, description: "${goalData.description}"` : ""} },`;

  // Determine which file to add to
  let targetFile;
  if (goalData.club === "Portugal") {
    targetFile = "other-eras.ts";
  } else if (goalData.club === "Al Nassr") {
    targetFile = "other-eras.ts";
  } else {
    console.log("Club not recognized. Adding to other-eras.ts.");
    targetFile = "other-eras.ts";
  }

  const filePath = path.join(GOALS_DIR, targetFile);
  let content = fs.readFileSync(filePath, "utf8");

  // Find the appropriate array to insert into
  let arrayName;
  if (goalData.club === "Portugal") {
    arrayName = "portugalGoals";
  } else if (goalData.club === "Al Nassr") {
    arrayName = "alNassrGoals";
  } else {
    arrayName = "alNassrGoals";
  }

  const arrayStart = content.indexOf(`export const ${arrayName}`);
  if (arrayStart === -1) {
    console.error(`Array ${arrayName} not found in ${targetFile}`);
    return null;
  }

  const insertPoint = content.lastIndexOf("];", arrayStart);
  if (insertPoint === -1) {
    console.error(`End of ${arrayName} array not found`);
    return null;
  }

  content = content.slice(0, insertPoint) + goalEntry + "\n" + content.slice(insertPoint);
  fs.writeFileSync(filePath, content);

  console.log(`\n✅ Added goal #${newId}:`);
  console.log(`   Date: ${goalData.date}`);
  console.log(`   Opponent: ${goalData.opponent}`);
  console.log(`   Club: ${goalData.club}`);
  console.log(`   File: ${targetFile}`);

  return newId;
}

// Update totals
function updateTotals() {
  const counts = countGoalsByClub();
  const totalGoals = Object.values(counts).reduce((a, b) => a + b, 0);

  // Update eras.ts
  let erasContent = fs.readFileSync(ERAS_FILE, "utf8");
  if (counts["Al Nassr"]) {
    erasContent = erasContent.replace(
      /slug: "al-nassr"[\s\S]*?goalsScored:\s*\d+/,
      (match) => match.replace(/goalsScored:\s*\d+/, `goalsScored: ${counts["Al Nassr"]}`)
    );
  }
  if (counts["Portugal"]) {
    erasContent = erasContent.replace(
      /slug: "portugal"[\s\S]*?goalsScored:\s*\d+/,
      (match) => match.replace(/goalsScored:\s*\d+/, `goalsScored: ${counts["Portugal"]}`)
    );
  }
  fs.writeFileSync(ERAS_FILE, erasContent);

  // Update records.ts
  let recordsContent = fs.readFileSync(RECORDS_FILE, "utf8");
  recordsContent = recordsContent.replace(
    /title: "Most Career Goals"[\s\S]*?value:\s*"(\d+)"/,
    (match) => match.replace(/value:\s*"\d+"/, `value: "${totalGoals}"`)
  );
  if (counts["Portugal"]) {
    recordsContent = recordsContent.replace(
      /title: "Most International Goals"[\s\S]*?value:\s*"(\d+)"/,
      (match) => match.replace(/value:\s*"\d+"/, `value: "${counts["Portugal"]}"`)
    );
  }
  fs.writeFileSync(RECORDS_FILE, recordsContent);

  console.log(`\n📊 Updated totals:`);
  console.log(`   Total career goals: ${totalGoals}`);
  console.log(`   Al Nassr: ${counts["Al Nassr"] || 0}`);
  console.log(`   Portugal: ${counts["Portugal"] || 0}`);
}

// Main
function main() {
  const params = parseArgs();

  if (Object.keys(params).length === 0) {
    console.log("=== CR7 Goal Adder ===\n");
    console.log("Usage:");
    console.log('  node scripts/add-goal.js --club "Al Nassr" --opponent "Al Hilal" --date "2026-07-05" --minute 62 --result "2-1" --type "penalty"');
    console.log("\nRequired parameters:");
    console.log("  --club       Club name (Al Nassr or Portugal)");
    console.log("  --opponent   Opponent name");
    console.log("  --date       Match date (YYYY-MM-DD)");
    console.log("\nOptional parameters:");
    console.log("  --minute     Goal minute (default: 0)");
    console.log("  --result     Match result (default: 0-0)");
    console.log("  --type       Goal type: right-foot, left-foot, header, penalty, free-kick (default: right-foot)");
    console.log("  --homeAway   home, away, or neutral (default: home)");
    console.log("  --competition Competition name (default: Saudi Pro League)");
    console.log("  --season     Season (default: current year)");
    console.log("  --description Goal description");
    process.exit(0);
  }

  if (!params.club || !params.opponent || !params.date) {
    console.error("Error: --club, --opponent, and --date are required!");
    process.exit(1);
  }

  const goalData = {
    club: params.club,
    opponent: params.opponent,
    date: params.date,
    minute: parseInt(params.minute) || 0,
    matchResult: params.result || "0-0",
    goalType: params.type || "right-foot",
    bodyPart: params.type === "header" ? "header" : "foot",
    homeAway: params.homeAway || "home",
    competition: params.competition || (params.club === "Portugal" ? "International" : "Saudi Pro League"),
    season: params.season || new Date().getFullYear().toString(),
    description: params.description,
  };

  addGoal(goalData);
  updateTotals();
}

main();

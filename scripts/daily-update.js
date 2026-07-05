#!/usr/bin/env node
/**
 * Daily Goal Update Script for CR7 Tracker
 *
 * Fetches Ronaldo's latest goals from API-Football and updates the data files.
 *
 * Usage:
 *   node scripts/daily-update.js
 *
 * Environment:
 *   RAPIDAPI_KEY - Your RapidAPI key for api-football (get from rapidapi.com)
 *
 * This script:
 * 1. Fetches recent Al Nassr and Portugal goals from the API
 * 2. Compares with existing data to find new goals
 * 3. Adds new goals to the data files
 * 4. Updates era totals and record counts
 */

const axios = require("axios");
const fs = require("fs");
const path = require("path");

// Configuration
const RAPIDAPI_KEY = process.env.RAPIDAPI_KEY || "YOUR_RAPIDAPI_KEY_HERE";
const AL_NASSR_TEAM_ID = 2932; // Al Nassr FC
const PORTUGAL_TEAM_ID = 1; // Portugal national team
const RONALDO_PLAYER_ID = 855; // Cristiano Ronaldo on API-Football

const API_BASE = "https://api-football-v1.p.rapidapi.com/v3";

// File paths
const GOALS_DIR = path.join(__dirname, "..", "data", "goals");
const ERAS_FILE = path.join(__dirname, "..", "data", "eras.ts");
const RECORDS_FILE = path.join(__dirname, "..", "data", "records.ts");

// Headers for API-Football
const headers = {
  "x-rapidapi-key": RAPIDAPI_KEY,
  "x-rapidapi-host": "api-football-v1.p.rapidapi.com",
};

/**
 * Fetch recent goals for a team from API-Football
 */
async function fetchTeamGoals(teamId, lastDate) {
  try {
    const response = await axios.get(`${API_BASE}/fixtures`, {
      headers,
      params: {
        team: teamId,
        last: 10, // Last 10 fixtures
        status: "FT", // Only finished matches
      },
    });

    const fixtures = response.data.response || [];
    const goals = [];

    for (const fixture of fixtures) {
      const fixtureDate = fixture.fixture.date.split("T")[0];
      if (new Date(fixtureDate) <= new Date(lastDate)) continue;

      // Get goal events for this fixture
      const eventsResponse = await axios.get(`${API_BASE}/fixtures/events`, {
        headers,
        params: { fixture: fixture.fixture.id },
      });

      const events = eventsResponse.data.response || [];
      for (const event of events) {
        if (
          event.type === "Goal" &&
          event.player.id === RONALDO_PLAYER_ID &&
          !event.detail.includes("Own Goal")
        ) {
          goals.push({
            date: fixtureDate,
            minute: parseInt(event.time.elapsed) || 0,
            opponent: fixture.teams.away.name,
            competition: fixture.league.name,
            season: fixture.league.season?.toString() || new Date().getFullYear().toString(),
            club: teamId === AL_NASSR_TEAM_ID ? "Al Nassr" : "Portugal",
            homeAway: fixture.teams.home.id === teamId ? "home" : "away",
            matchResult: `${fixture.teams.home.score}-${fixture.teams.away.score}`,
            goalType: event.detail.includes("Penalty")
              ? "penalty"
              : event.detail.includes("Head")
              ? "header"
              : event.detail.includes("Free")
              ? "free-kick"
              : "right-foot",
            bodyPart: event.detail.includes("Head") ? "header" : "foot",
            description: event.comments || undefined,
          });
        }
      }
    }

    return goals;
  } catch (error) {
    console.error(`Error fetching goals for team ${teamId}:`, error.message);
    return [];
  }
}

/**
 * Read existing goals from data files
 */
function readExistingGoals() {
  const goals = [];
  const files = ["index.ts", "other-eras.ts", "real-madrid-late.ts"];

  for (const file of files) {
    const filePath = path.join(GOALS_DIR, file);
    if (fs.existsSync(filePath)) {
      const content = fs.readFileSync(filePath, "utf8");
      const matches = [...content.matchAll(/\{\s*id:\s*(\d+)[^}]*date:\s*"([^"]+)"[^}]*opponent:\s*"([^"]+)"/g)];
      for (const match of matches) {
        goals.push({
          id: parseInt(match[1]),
          date: match[2],
          opponent: match[3],
        });
      }
    }
  }

  return goals;
}

/**
 * Find the highest goal ID in existing data
 */
function getHighestGoalId(existingGoals) {
  return existingGoals.reduce((max, g) => Math.max(max, g.id), 0);
}

/**
 * Check if a goal already exists
 */
function goalExists(existingGoals, date, opponent, minute) {
  return existingGoals.some(
    (g) => g.date === date && g.opponent === opponent && Math.abs(g.minute - minute) < 5
  );
}

/**
 * Add new goals to the appropriate data file
 */
function addGoalsToData(newGoals, existingGoals, highestId) {
  if (newGoals.length === 0) {
    console.log("No new goals to add.");
    return 0;
  }

  let addedCount = 0;
  const portugalGoals = [];
  const alNassrGoals = [];

  for (const goal of newGoals) {
    if (goalExists(existingGoals, goal.date, goal.opponent, goal.minute)) {
      console.log(`Goal already exists: ${goal.date} vs ${goal.opponent}`);
      continue;
    }

    highestId++;
    const goalEntry = { ...goal, id: highestId };

    if (goal.club === "Portugal") {
      portugalGoals.push(goalEntry);
    } else {
      alNassrGoals.push(goalEntry);
    }

    addedCount++;
    console.log(`NEW GOAL #${highestId}: ${goal.date} vs ${goal.opponent} (${goal.club})`);
  }

  // Add Portugal goals to other-eras.ts
  if (portugalGoals.length > 0) {
    const erasPath = path.join(GOALS_DIR, "other-eras.ts");
    let content = fs.readFileSync(erasPath, "utf8");

    // Find the end of portugalGoals array
    const insertPoint = content.lastIndexOf("];", content.indexOf("export const portugalGoals"));
    if (insertPoint > -1) {
      const goalEntries = portugalGoals
        .map(
          (g) =>
            `  { id: ${g.id}, date: "${g.date}", minute: ${g.minute}, opponent: "${g.opponent}", competition: "${g.competition}", season: "${g.season}", club: "Portugal", homeAway: "${g.homeAway}", matchResult: "${g.matchResult}", goalType: "${g.goalType}", bodyPart: "${g.bodyPart}"${g.description ? `, description: "${g.description}"` : ""} },`
        )
        .join("\n");

      content = content.slice(0, insertPoint) + goalEntries + "\n" + content.slice(insertPoint);
      fs.writeFileSync(erasPath, content);
      console.log(`Added ${portugalGoals.length} Portugal goals.`);
    }
  }

  // Add Al Nassr goals to other-eras.ts
  if (alNassrGoals.length > 0) {
    const erasPath = path.join(GOALS_DIR, "other-eras.ts");
    let content = fs.readFileSync(erasPath, "utf8");

    // Find the end of alNassrGoals array
    const insertPoint = content.lastIndexOf("];", content.indexOf("export const alNassrGoals"));
    if (insertPoint > -1) {
      const goalEntries = alNassrGoals
        .map(
          (g) =>
            `  { id: ${g.id}, date: "${g.date}", minute: ${g.minute}, opponent: "${g.opponent}", competition: "${g.competition}", season: "${g.season}", club: "Al Nassr", homeAway: "${g.homeAway}", matchResult: "${g.matchResult}", goalType: "${g.goalType}", bodyPart: "${g.bodyPart}"${g.description ? `, description: "${g.description}"` : ""} },`
        )
        .join("\n");

      content = content.slice(0, insertPoint) + goalEntries + "\n" + content.slice(insertPoint);
      fs.writeFileSync(erasPath, content);
      console.log(`Added ${alNassrGoals.length} Al Nassr goals.`);
    }
  }

  return addedCount;
}

/**
 * Update era totals in eras.ts
 */
function updateEraTotals() {
  let content = fs.readFileSync(ERAS_FILE, "utf8");

  // Count goals in each era from data files
  const goalCounts = countGoalsByClub();

  // Update Al Nassr goals
  content = content.replace(
    /slug: "al-nassr"[\s\S]*?goalsScored:\s*\d+/,
    (match) => match.replace(/goalsScored:\s*\d+/, `goalsScored: ${goalCounts["Al Nassr"] || 129}`)
  );

  // Update Portugal goals
  content = content.replace(
    /slug: "portugal"[\s\S]*?goalsScored:\s*\d+/,
    (match) => match.replace(/goalsScored:\s*\d+/, `goalsScored: ${goalCounts["Portugal"] || 146}`)
  );

  fs.writeFileSync(ERAS_FILE, content);
  console.log("Updated era totals.");
}

/**
 * Count goals by club from data files
 */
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

/**
 * Update record totals
 */
function updateRecords() {
  const goalCounts = countGoalsByClub();
  const totalGoals = Object.values(goalCounts).reduce((a, b) => a + b, 0);
  const portugalGoals = goalCounts["Portugal"] || 146;

  let content = fs.readFileSync(RECORDS_FILE, "utf8");

  // Update total goals
  content = content.replace(/value:\s*"(\d+)"/, (match, val) => {
    if (content.indexOf(match) < content.indexOf("Most International Goals")) {
      return match.replace(val, totalGoals.toString());
    }
    return match;
  });

  // Update international goals
  content = content.replace(/title:\s*"Most International Goals"[\s\S]*?value:\s*"(\d+)"/, (match, val) => {
    return match.replace(val, portugalGoals.toString());
  });

  fs.writeFileSync(RECORDS_FILE, content);
  console.log("Updated records.");
}

/**
 * Main function
 */
async function main() {
  console.log("=== CR7 Daily Goal Update ===\n");

  if (RAPIDAPI_KEY === "YOUR_RAPIDAPI_KEY_HERE") {
    console.log("⚠️  No API key configured!");
    console.log("To use this script:");
    console.log("1. Get a free API key from https://rapidapi.com/api-sports/api/api-football");
    console.log("2. Set the environment variable: RAPIDAPI_KEY=your_key_here");
    console.log("3. Run: node scripts/daily-update.js\n");
    console.log("Or add your key directly to this script.\n");
    process.exit(1);
  }

  // Read existing goals
  const existingGoals = readExistingGoals();
  const highestId = getHighestGoalId(existingGoals);
  console.log(`Found ${existingGoals.length} existing goals (highest ID: ${highestId})\n`);

  // Find last update date
  const lastGoal = existingGoals.sort((a, b) => new Date(b.date) - new Date(a.date))[0];
  const lastDate = lastGoal ? lastGoal.date : "2026-06-01";
  console.log(`Last goal date: ${lastDate}\n`);

  // Fetch new goals
  console.log("Fetching Al Nassr goals...");
  const alNassrGoals = await fetchTeamGoals(AL_NASSR_TEAM_ID, lastDate);
  console.log(`Found ${alNassrGoals.length} new Al Nassr goals\n`);

  console.log("Fetching Portugal goals...");
  const portugalGoals = await fetchTeamGoals(PORTUGAL_TEAM_ID, lastDate);
  console.log(`Found ${portugalGoals.length} new Portugal goals\n`);

  // Add new goals
  const allNewGoals = [...alNassrGoals, ...portugalGoals];
  const addedCount = addGoalsToData(allNewGoals, existingGoals, highestId);

  // Update totals
  if (addedCount > 0) {
    updateEraTotals();
    updateRecords();
  }

  // Summary
  console.log("\n=== Summary ===");
  console.log(`New goals added: ${addedCount}`);
  console.log(`Total goals: ${existingGoals.length + addedCount}`);
  console.log("Done!");
}

// Run the script
main().catch(console.error);

const axios = require('axios');
const fs = require('fs');

async function scrape() {
  console.log("Starting daily scrape...");
  try {
    // This is a sample scraper. You can change this URL to any site you want to monitor.
    const response = await axios.get('https://news.ycombinator.com/');
    const content = response.data;
    
    // We save the results to a file that GitHub Actions will commit back to your repo.
    fs.writeFileSync('last_scrape.html', content);
    console.log("Scrape complete. Saved to last_scrape.html");
  } catch (error) {
    console.error("Scrape failed:", error.message);
  }
}

scrape();

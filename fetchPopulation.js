#!/usr/bin/env node

/**
 * fetchPopulation.js
 * Usage: node fetchPopulation.js 2020
 * Retrieves Armenia's population for the given year from the World Bank API
 */

const https = require('https');

async function fetchPopulation(year) {
  return new Promise((resolve, reject) => {
    const url = `https://api.worldbank.org/v2/country/AM/indicator/SP.POP.TOTL?date=${year}&format=json`;

    https.get(url, (res) => {
      let data = '';
      
      res.on('data', chunk => data += chunk);

      res.on('end', () => {
        try {
          const json = JSON.parse(data);
          if (json[1] && json[1][0] && json[1][0].value != null) {
            resolve(json[1][0].value);
          } else {
            reject(new Error(`No population data available for ${year}.`));
          }
        } catch (err) {
          reject(new Error('Failed to parse JSON response.'));
        }
      });
    }).on('error', (err) => {
      reject(err);
    });
  });
}

(async () => {
  const yearArg = process.argv[2];
  if (!yearArg || !/^\d{4}$/.test(yearArg)) {
    console.error('Please provide a valid year (e.g., 2020).');
    process.exit(1);
  }

  try {
    const population = await fetchPopulation(yearArg);
    console.log(`Population of Armenia in ${yearArg}: ${population.toLocaleString()}`);
  } catch (err) {
    console.error('Error:', err.message);
    process.exit(1);
  }
})();

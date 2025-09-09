const arr = require('./ArmenianPopulation');
// console.log(arr[1]);
const yearArg = process.argv[2];

if (!yearArg || !/^\d{4}$/.test(yearArg)) {
  console.error('❌ Please provide a valid year (e.g., 2020).');
  process.exit(1);
}

// World Bank JSON is in format: [meta, data[]]
const data = arr[1]; // second element is the array of population records

// Find the record with matching date
const record = data.find(item => item.date === yearArg);

if (record && record.value !== null) {
  console.log(`✅ Population of Armenia in ${yearArg}: ${record.value.toLocaleString()}`);
} else {
  console.log(`⚠️error: No population data found for ${yearArg}`);
}

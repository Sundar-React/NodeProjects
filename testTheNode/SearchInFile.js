const fs = require('fs');

fs.readFile('my.txt', 'utf8', (err, data) => {
  if (err) {
    console.error('Error reading file:', err);
    return;
  }

  // Example: Find a specific phrase
  const searchTerm = 'Sir';
  if (data.includes(searchTerm)) {
    console.log(`Found "${searchTerm}" in the document.`);
  }

  // Example: Extract a specific line
  const lines = data.split('\n');
  console.log('First line:', lines);
});
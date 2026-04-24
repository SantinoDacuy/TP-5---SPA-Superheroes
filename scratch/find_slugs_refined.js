
const fs = require('fs');

const file = 'C:\\Users\\santi\\.gemini\\antigravity\\brain\\3edbfa1a-e2f5-4e87-b397-ab516e6b4ebe\\.system_generated\\steps\\181\\content.md';
const content = fs.readFileSync(file, 'utf8');
const jsonStart = content.indexOf('[');
const data = JSON.parse(content.substring(jsonStart));

const heroes = [
  'Spider-Man', 'Iron Man', 'Captain America', 'Thor', 'Hulk', 'Black Widow', 'Doctor Strange', 'Black Panther', 'Captain Marvel', 'Vision',
  'Hawkeye', 'Scarlet Witch', 'Quicksilver', 'Daredevil', 'Ant-Man', 'Wasp', 'Winter Soldier', 'Star-Lord', 'Gamora',
  'Superman', 'Batman', 'Wonder Woman', 'Flash', 'Green Lantern', 'Aquaman', 'Cyborg', 'Hawkman', 'Black Canary', 'Green Arrow', 'Atom',
  'Zatanna', 'Vixen', 'Firestorm', 'Mera', 'Starfire', 'Raven', 'Robin', 'Beast Boy'
];

const results = {};
heroes.forEach(h => {
  // Try exact match first
  let match = data.find(d => d.name.toLowerCase() === h.toLowerCase());
  // If not, try includes but prioritize certain publishers if possible
  if (!match) {
    match = data.find(d => d.name.toLowerCase().includes(h.toLowerCase()));
  }
  if (match) {
    results[h] = match.slug;
  } else {
    results[h] = 'NOT FOUND';
  }
});

console.log(JSON.stringify(results, null, 2));

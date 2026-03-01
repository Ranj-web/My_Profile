const fs = require('fs');
const stats = fs.statSync('public/profile.jpg');
console.log('Size:', stats.size);
const buffer = fs.readFileSync('public/profile.jpg', { length: 100 });
console.log('Header:', buffer.toString('utf8', 0, 15));

const https = require('https');
const fs = require('fs');
const path = require('path');

function download(url, dest) {
  return new Promise((resolve, reject) => {
    https.get(url, (response) => {
      if (response.statusCode >= 300 && response.statusCode < 400 && response.headers.location) {
        return download(response.headers.location, dest).then(resolve).catch(reject);
      }
      
      if (response.statusCode !== 200) {
        return reject(new Error(`Failed to get '${url}' (${response.statusCode})`));
      }

      const file = fs.createWriteStream(dest);
      response.pipe(file);
      file.on('finish', () => {
        file.close(resolve);
      });
    }).on('error', (err) => {
      fs.unlink(dest, () => reject(err));
    });
  });
}

if (!fs.existsSync('public')) {
  fs.mkdirSync('public');
}

download('https://photos.fife.usercontent.google.com/pw/AP1GczMyg4nja4kay87o1t8y4j2k0srcgpIYmDnQ418NqJHy8qpXwfrfi4Ub=w698-h911-s-no-gm', 'public/profile.jpg')
  .then(() => console.log('Downloaded successfully!'))
  .catch(err => console.error('Error:', err));

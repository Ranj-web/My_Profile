const fs = require('fs');
const { Readable } = require('stream');
const { finished } = require('stream/promises');

async function download() {
  try {
    if (!fs.existsSync('public')) {
      fs.mkdirSync('public');
    }
    const res = await fetch("https://photos.fife.usercontent.google.com/pw/AP1GczMyg4nja4kay87o1t8y4j2k0srcgpIYmDnQ418NqJHy8qpXwfrfi4Ub=w698-h911-s-no-gm?authuser=0");
    if (!res.ok) {
      console.error(`Failed: ${res.status} ${res.statusText}`);
      return;
    }
    const fileStream = fs.createWriteStream("public/profile.jpg");
    await finished(Readable.fromWeb(res.body).pipe(fileStream));
    console.log("Download successful!");
  } catch (err) {
    console.error("Error:", err.message);
  }
}

download();

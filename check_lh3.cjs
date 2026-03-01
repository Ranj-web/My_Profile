const https = require('https');
https.get('https://lh3.googleusercontent.com/pw/AP1GczMyg4nja4kay87o1t8y4j2k0srcgpIYmDnQ418NqJHy8qpXwfrfi4Ub=w698-h911-s-no-gm', (res) => {
  console.log(res.headers.location);
});

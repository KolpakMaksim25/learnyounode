const http = require('http');

const results = [];
let count = 0;

function httpGet(index) {
  http.get(process.argv[2 + index], (response) => {
    let data = '';

    response.on('data', (chunk) => {
      data += chunk;
    });

    response.on('end', () => {
      results[index] = data;
      count++;

      if (count === 3) {
        results.forEach((item) => {
          console.log(item);
        });
      }
    });

  });
}

for (let i = 0; i < 3; i++) {
  httpGet(i);
}
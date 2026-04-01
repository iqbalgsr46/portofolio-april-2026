const fs = require('fs');
const https = require('https');

const url = 'https://reactbits.dev/r/LogoLoop-TS-TW.json';
const options = { headers: { 'User-Agent': 'Mozilla/5.0', 'Accept': 'application/json' }};

https.get(url, options, (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    fs.writeFileSync('logoloop.json', data);
    console.log('Status:', res.statusCode);
    if (res.statusCode === 200) {
      try {
        const parsed = JSON.parse(data);
        console.log('Keys:', Object.keys(parsed));
        if (parsed.files) {
          parsed.files.forEach(f => {
            console.log('File:', f.name);
          });
        }
      } catch(e) {
        console.log('Not JSON, got HTML maybe. Length:', data.length);
      }
    } else {
      console.log('Bad status, data:', data.substring(0, 200));
    }
  });
}).on('error', e => console.error('Error:', e.message));

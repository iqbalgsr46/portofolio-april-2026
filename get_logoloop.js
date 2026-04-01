const https = require('https');
const fs = require('fs');

const url = 'https://reactbits.dev/r/LogoLoop-JS-CSS.json';

const req = https.get(url, {
  headers: {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
    'Accept': 'application/json, text/plain, */*',
    'Referer': 'https://reactbits.dev',
  }
}, (res) => {
  console.log('Status:', res.statusCode);
  console.log('Headers:', JSON.stringify(res.headers, null, 2));
  
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    fs.writeFileSync('logoloop_registry.json', data);
    console.log('Saved. Length:', data.length);
    console.log('First 500 chars:', data.substring(0, 500));
    
    if (data.startsWith('{')) {
      try {
        const json = JSON.parse(data);
        console.log('\nTop-level keys:', Object.keys(json));
        if (json.files) {
          json.files.forEach((f, i) => {
            console.log(`\nFile ${i}: ${f.name || f.path}`);
            fs.writeFileSync(`logoloop_file_${i}.txt`, f.content || '');
            console.log('Content length:', (f.content || '').length);
          });
        }
      } catch(e) {
        console.log('Parse error:', e.message);
      }
    }
  });
});

req.on('error', e => console.error('Request error:', e.message));
req.end();

import urllib.request
import json

url = "https://api.github.com/repos/DavidHDev/react-bits/git/trees/main?recursive=1"
req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
try:
    with urllib.request.urlopen(req) as response:
        data = json.loads(response.read().decode())
        
        paths = [p['path'] for p in data.get('tree', []) if 'Logo' in p['path'] or 'Loop' in p['path']]
        with open('logo_paths.txt', 'w') as f:
            f.write('\n'.join(paths))
        print("Done")
except Exception as e:
    with open('logo_paths.txt', 'w') as f:
        f.write(str(e))
    print("ERROR:", e)

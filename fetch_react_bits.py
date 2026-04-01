import urllib.request
import json

url = "https://api.github.com/repos/DavidHDev/react-bits/git/trees/main?recursive=1"
req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
try:
    with urllib.request.urlopen(req) as response:
        data = json.loads(response.read().decode())
        
        for p in data.get('tree', []):
            if 'LogoWall.jsx' in p['path'] or 'LogoWall.tsx' in p['path']:
                print("FOUND:", p['path'])
                
                raw_url = f"https://raw.githubusercontent.com/DavidHDev/react-bits/main/{p['path']}"
                req2 = urllib.request.Request(raw_url, headers={'User-Agent': 'Mozilla/5.0'})
                with urllib.request.urlopen(req2) as res2:
                    content = res2.read().decode()
                    with open("c:\\portofolio-april-2026\\components\\ui\\LogoWall.tsx", "w", encoding="utf-8") as out:
                        out.write(content)
                    print("WROTE FILE SUCCESSFULLY")
except Exception as e:
    print("ERROR:", e)

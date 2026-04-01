const fs = require('fs');

async function fetchLogo() {
  try {
    const res = await fetch('https://raw.githubusercontent.com/DavidHDev/react-bits/main/src/components/Backgrounds/LogoWall/LogoWall.tsx');
    if (res.ok) {
      const text = await res.text();
      fs.writeFileSync('c:\\portofolio-april-2026\\components\\ui\\LogoWall.tsx', text);
      console.log('Saved LogoWall.tsx');
    } else {
      console.log('Failed from Backgrounds:', res.status);
    }
  } catch (err) {
    console.error(err);
  }
}

fetchLogo();

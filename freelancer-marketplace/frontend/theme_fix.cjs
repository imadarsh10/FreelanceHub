const fs = require('fs');
const path = require('path');

const cssPath = path.join('d:', 'IBM MINI PROJECT', 'freelancer-marketplace', 'frontend', 'src', 'App.css');
let css = fs.readFileSync(cssPath, 'utf8');

// Replace hardcoded primary/indigo colors to white/gray variants
css = css.replace(/rgba\(99,\s*102,\s*241/g, 'rgba(255, 255, 255');
css = css.replace(/rgba\(139,\s*92,\s*246/g, 'rgba(200, 200, 200');
css = css.replace(/rgba\(6,\s*182,\s*212/g, 'rgba(150, 150, 150');

// Fix text colors on things that are now white instead of indigo
// 1. .btn-primary text should be black
css = css.replace(/\.btn-primary \{(?:[\s\S]*?)color:\s*white;/g, (match) => match.replace('color: white;', 'color: #000000; font-weight: 700;'));
css = css.replace(/\.hero-btn-primary \{(?:[\s\S]*?)color:\s*white;/g, (match) => match.replace('color: white;', 'color: #000000; font-weight: 700;'));

// Fix transparent text fill if primary background is white
// If text is white and background is white we wouldn't see it, but we already set:
// -webkit-text-fill-color: transparent where background-clip is text.

fs.writeFileSync(cssPath, css);
console.log('App.css updated with Nothing theme tweaks!');

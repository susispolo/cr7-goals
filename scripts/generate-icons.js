const sharp = require('sharp');

const bg = '#0a0f0d';
const gold = '#d4af37';

async function createIcons() {
  // OG Image (1200x630)
  const ogSvg = `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style="stop-color:#0a0f0d"/>
        <stop offset="100%" style="stop-color:#1a1a2e"/>
      </linearGradient>
    </defs>
    <rect width="1200" height="630" fill="url(#g)"/>
    <circle cx="1050" cy="315" r="250" fill="none" stroke="${gold}" stroke-width="2" opacity="0.15"/>
    <circle cx="1050" cy="315" r="180" fill="none" stroke="${gold}" stroke-width="1" opacity="0.1"/>
    <text x="600" y="220" text-anchor="middle" font-family="Arial, sans-serif" font-size="28" fill="white" opacity="0.5" letter-spacing="8">CRISTIANO RONALDO</text>
    <text x="600" y="350" text-anchor="middle" font-family="Arial, sans-serif" font-size="160" font-weight="bold" fill="${gold}" letter-spacing="-4">976</text>
    <text x="600" y="420" text-anchor="middle" font-family="Arial, sans-serif" font-size="36" fill="white" opacity="0.7" letter-spacing="6">CAREER GOALS</text>
    <text x="600" y="520" text-anchor="middle" font-family="Arial, sans-serif" font-size="18" fill="white" opacity="0.3">The Complete Journey</text>
  </svg>`;
  await sharp(Buffer.from(ogSvg)).png().toFile('public/og-image.png');
  console.log('Created og-image.png');

  // Icon 512x512
  const icon512 = `<svg width="512" height="512" xmlns="http://www.w3.org/2000/svg">
    <rect width="512" height="512" fill="${bg}" rx="64"/>
    <text x="256" y="200" text-anchor="middle" font-family="Arial, sans-serif" font-size="120" font-weight="bold" fill="${gold}">CR7</text>
    <text x="256" y="340" text-anchor="middle" font-family="Arial, sans-serif" font-size="48" fill="white" opacity="0.8">976</text>
    <text x="256" y="400" text-anchor="middle" font-family="Arial, sans-serif" font-size="20" fill="white" opacity="0.4" letter-spacing="4">GOALS</text>
  </svg>`;
  await sharp(Buffer.from(icon512)).png().toFile('public/icon-512.png');
  console.log('Created icon-512.png');

  // Icon 192x192
  const icon192 = `<svg width="192" height="192" xmlns="http://www.w3.org/2000/svg">
    <rect width="192" height="192" fill="${bg}" rx="24"/>
    <text x="96" y="80" text-anchor="middle" font-family="Arial, sans-serif" font-size="50" font-weight="bold" fill="${gold}">CR7</text>
    <text x="96" y="130" text-anchor="middle" font-family="Arial, sans-serif" font-size="28" fill="white" opacity="0.8">976</text>
    <text x="96" y="155" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" fill="white" opacity="0.4" letter-spacing="2">GOALS</text>
  </svg>`;
  await sharp(Buffer.from(icon192)).png().toFile('public/icon-192.png');
  console.log('Created icon-192.png');

  // Apple touch icon 180x180
  const apple = `<svg width="180" height="180" xmlns="http://www.w3.org/2000/svg">
    <rect width="180" height="180" fill="${bg}"/>
    <text x="90" y="75" text-anchor="middle" font-family="Arial, sans-serif" font-size="46" font-weight="bold" fill="${gold}">CR7</text>
    <text x="90" y="120" text-anchor="middle" font-family="Arial, sans-serif" font-size="26" fill="white" opacity="0.8">976</text>
    <text x="90" y="145" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" fill="white" opacity="0.4" letter-spacing="2">GOALS</text>
  </svg>`;
  await sharp(Buffer.from(apple)).png().toFile('public/apple-touch-icon.png');
  console.log('Created apple-touch-icon.png');
}

createIcons().catch(console.error);

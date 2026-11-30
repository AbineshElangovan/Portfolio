const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

const width = 2560;
const height = 1440;

const dir = 'C:\\Users\\eabin\\.gemini\\antigravity\\brain\\16254024-187f-4d69-b7e7-278ba643b86e\\.user_uploaded';
const f1 = path.join(dir, 'media_1795785058668_14e1b83c.webp'); // VSB
const f2 = path.join(dir, 'media_1795785058668_72f76a80.webp'); // Seshasayee

async function createCollegePlaque(src, outName, collegeTitle, subTitle, accreditation, degree) {
  // 1. Process the campus photo: upscale with lanczos3, mild sharpen, color grading
  const photoW = 1600;
  const photoH = 960;
  const photoBuf = await sharp(src)
    .resize(photoW, photoH, { fit: 'cover', kernel: 'lanczos3' })
    .sharpen({ sigma: 1.2, m1: 1.0, m2: 2.0 })
    .modulate({ saturation: 1.08, brightness: 1.02 })
    .toBuffer();

  // 2. Generate the 4K architectural layout SVG
  const svg = `
  <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="bgGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#0e131b" />
        <stop offset="50%" stop-color="#161e2a" />
        <stop offset="100%" stop-color="#0a0e14" />
      </linearGradient>
      <linearGradient id="goldText" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#c9a66b" />
        <stop offset="50%" stop-color="#e8cf9b" />
        <stop offset="100%" stop-color="#b08d4b" />
      </linearGradient>
    </defs>

    <rect width="100%" height="100%" fill="url(#bgGrad)" />

    <!-- Architectural Grid Lines -->
    <pattern id="archGrid" width="80" height="80" patternUnits="userSpaceOnUse">
      <path d="M 80 0 L 0 0 0 80" fill="none" stroke="#222f3e" stroke-width="1.2" stroke-opacity="0.35" />
    </pattern>
    <rect width="100%" height="100%" fill="url(#archGrid)" />

    <!-- Ambient Glow behind photo -->
    <circle cx="1280" cy="650" r="700" fill="#c9a66b" opacity="0.08" />

    <!-- Photo Container Frame -->
    <rect x="${(width - photoW)/2 - 12}" y="128" width="${photoW + 24}" height="${photoH + 24}" rx="24" fill="#1b2432" stroke="#c9a66b" stroke-width="2" stroke-opacity="0.4" />

    <!-- Bottom Architectural Plaque -->
    <g transform="translate(${(width - photoW)/2}, ${140 + photoH + 30})">
      <rect width="${photoW}" height="220" rx="20" fill="#121822" stroke="#263445" stroke-width="1.5" />
      
      <!-- Gold Badge Top Line -->
      <path d="M 0 0 L ${photoW} 0" stroke="url(#goldText)" stroke-width="3" />

      <!-- College Title & Subtitle -->
      <text x="50" y="55" fill="url(#goldText)" font-family="'Cinzel', 'Playfair Display', Georgia, serif" font-size="34" font-weight="bold" letter-spacing="1.5">
        ${collegeTitle}
      </text>

      <text x="50" y="100" fill="#e2e8f0" font-family="'Inter', sans-serif" font-size="20" font-weight="500" letter-spacing="0.5">
        ${subTitle} &#8226; ${accreditation}
      </text>

      <!-- Degree Badge -->
      <g transform="translate(50, 135)">
        <rect width="520" height="48" rx="10" fill="#1a2332" stroke="#c9a66b" stroke-width="1.5" />
        <text x="25" y="31" fill="#e8cf9b" font-family="monospace" font-size="18" font-weight="bold">
          ${degree}
        </text>
      </g>

      <!-- Academic Distinction Pill -->
      <g transform="translate(${photoW - 380}, 135)">
        <rect width="330" height="48" rx="10" fill="#0d2818" stroke="#10b981" stroke-width="1.5" />
        <text x="25" y="31" fill="#34d399" font-family="monospace" font-size="18" font-weight="bold">
          ACADEMIC DISTINCTION
        </text>
      </g>
    </g>
  </svg>
  `;

  // Composite SVG background with the upscaled photo placed at ((width - photoW)/2, 140)
  const baseImg = await sharp(Buffer.from(svg))
    .composite([
      {
        input: photoBuf,
        top: 140,
        left: Math.round((width - photoW) / 2),
      },
    ])
    .jpeg({ quality: 96 })
    .toFile(path.join('public/images', outName));

  console.log('Saved', outName, 'successfully');
}

async function run() {
  await createCollegePlaque(
    f1,
    'vsb-college-4k.jpg',
    'V.S.B. ENGINEERING COLLEGE',
    'Karur, Tamil Nadu',
    'Approved by AICTE, Affiliated to Anna University',
    'B.E. Computer Science and Engineering | 8.22 CGPA'
  );

  await createCollegePlaque(
    f2,
    'seshasayee-college-4k.jpg',
    'SESHASAYEE INSTITUTE OF TECHNOLOGY',
    'Tiruchirappalli, Tamil Nadu',
    'Govt. Aided Autonomous Institution | Estd. 1952',
    'Diploma in Paper Technology | 79.36% Distinction'
  );
}
run();

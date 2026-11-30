const sharp = require('sharp');
const fs = require('fs');

const width = 2560;
const height = 1440;

const svg = `
<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="darkBg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#070a10" />
      <stop offset="50%" stop-color="#0e131d" />
      <stop offset="100%" stop-color="#05070a" />
    </linearGradient>
    <linearGradient id="goldLine" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#c9a66b" />
      <stop offset="50%" stop-color="#e8cf9b" />
      <stop offset="100%" stop-color="#8d6e3b" />
    </linearGradient>
  </defs>

  <!-- Deep Technical Charcoal Background -->
  <rect width="100%" height="100%" fill="url(#darkBg)" />

  <!-- Subtle Blueprint Grid -->
  <pattern id="codeGrid" width="64" height="64" patternUnits="userSpaceOnUse">
    <path d="M 64 0 L 0 0 0 64" fill="none" stroke="#1e293b" stroke-width="1.2" stroke-opacity="0.35" />
  </pattern>
  <rect width="100%" height="100%" fill="url(#codeGrid)" />

  <!-- Ambient Light Halos -->
  <circle cx="350" cy="300" r="500" fill="#3776ab" opacity="0.15" />
  <circle cx="2200" cy="1100" r="550" fill="#ffd43b" opacity="0.1" />

  <!-- Main IDE & Development Workspace Frame -->
  <g transform="translate(120, 90)">
    <rect width="2320" height="1260" rx="22" fill="#0d1117" stroke="#30363d" stroke-width="2.5" />

    <!-- macOS Style Window Header -->
    <path d="M 0 22 Q 0 0 22 0 L 2298 0 Q 2320 0 2320 22 L 2320 68 L 0 68 Z" fill="#161b22" />
    
    <!-- Controls -->
    <circle cx="42" cy="34" r="8" fill="#ff5f56" />
    <circle cx="72" cy="34" r="8" fill="#ffbd2e" />
    <circle cx="102" cy="34" r="8" fill="#27c93f" />

    <!-- Open Editor Tabs -->
    <g transform="translate(150, 12)">
      <rect width="360" height="44" rx="8" fill="#0d1117" stroke="#30363d" stroke-width="1.2" />
      <text x="30" y="28" fill="#ffd43b" font-family="monospace" font-weight="bold" font-size="16">py qspiders_backend.py</text>
    </g>
    <g transform="translate(530, 12)">
      <rect width="300" height="44" rx="8" fill="#161b22" stroke="#21262d" stroke-width="1" />
      <text x="25" y="28" fill="#58a6ff" font-family="monospace" font-size="16">js ReactFrontend.jsx</text>
    </g>
    <g transform="translate(850, 12)">
      <rect width="300" height="44" rx="8" fill="#161b22" stroke="#21262d" stroke-width="1" />
      <text x="25" y="28" fill="#e2c285" font-family="monospace" font-size="16">sql oracle_database.sql</text>
    </g>

    <!-- QSpiders Official Accreditation Badge -->
    <g transform="translate(1580, 12)">
      <rect width="700" height="44" rx="8" fill="#1c2128" stroke="url(#goldLine)" stroke-width="1.5" />
      <text x="20" y="28" fill="#e8cf9b" font-family="monospace" font-size="14" font-weight="bold">QSPIDERS &#8226; PYTHON FULL STACK DEVELOPMENT (1 YEAR)</text>
    </g>

    <!-- LEFT: Python & Django Code Editor -->
    <g transform="translate(35, 115)">
      <!-- Line Numbers -->
      <g fill="#484f58" font-family="monospace" font-size="18">
        <text x="0" y="0">01</text>
        <text x="0" y="38">02</text>
        <text x="0" y="76">03</text>
        <text x="0" y="114">04</text>
        <text x="0" y="152">05</text>
        <text x="0" y="190">06</text>
        <text x="0" y="228">07</text>
        <text x="0" y="266">08</text>
        <text x="0" y="304">09</text>
        <text x="0" y="342">10</text>
        <text x="0" y="380">11</text>
        <text x="0" y="418">12</text>
        <text x="0" y="456">13</text>
        <text x="0" y="494">14</text>
        <text x="0" y="532">15</text>
        <text x="0" y="570">16</text>
        <text x="0" y="608">17</text>
        <text x="0" y="646">18</text>
        <text x="0" y="684">19</text>
        <text x="0" y="722">20</text>
        <text x="0" y="760">21</text>
      </g>

      <!-- Python Source Code with Syntax Highlighting -->
      <g transform="translate(55, 0)" font-family="Consolas, monospace" font-size="19">
        <text x="0" y="0"><tspan fill="#ff7b72">import</tspan> <tspan fill="#79c0ff">os, sys</tspan></text>
        <text x="0" y="38"><tspan fill="#ff7b72">from</tspan> <tspan fill="#79c0ff">django.db</tspan> <tspan fill="#ff7b72">import</tspan> <tspan fill="#ffa657">models, transaction</tspan></text>
        <text x="0" y="76"><tspan fill="#ff7b72">from</tspan> <tspan fill="#79c0ff">rest_framework</tspan> <tspan fill="#ff7b72">import</tspan> <tspan fill="#ffa657">viewsets, status, response</tspan></text>
        <text x="0" y="114"><tspan fill="#ff7b72">from</tspan> <tspan fill="#79c0ff">oracle_backend</tspan> <tspan fill="#ff7b72">import</tspan> <tspan fill="#ffa657">OracleConnectionPool</tspan></text>
        <text x="0" y="152"><tspan fill="#8b949e"># QSpiders Python Full Stack Curriculum: REST API &amp; Real-Time Architecture</tspan></text>
        <text x="0" y="190"><tspan fill="#ff7b72">class</tspan> <tspan fill="#ffd43b" font-weight="bold">PythonFullStackApplication</tspan><tspan fill="#c9d1d9">(</tspan><tspan fill="#ffa657">models.Model</tspan><tspan fill="#c9d1d9">):</tspan></text>
        <text x="40" y="228"><tspan fill="#79c0ff">stack_name</tspan> <tspan fill="#ff7b72">=</tspan> <tspan fill="#a5d6ff">"Python Full Stack Web Systems"</tspan></text>
        <text x="40" y="266"><tspan fill="#79c0ff">technologies</tspan> <tspan fill="#ff7b72">=</tspan> <tspan fill="#a5d6ff">["Python", "Django", "React.js", "Oracle SQL", "REST API"]</tspan></text>
        <text x="40" y="304"><tspan fill="#79c0ff">internship_org</tspan> <tspan fill="#ff7b72">=</tspan> <tspan fill="#a5d6ff">"QSpiders Training Institute"</tspan></text>
        <text x="40" y="342"><tspan fill="#79c0ff">duration</tspan> <tspan fill="#ff7b72">=</tspan> <tspan fill="#a5d6ff">"1 Year Intensive Hands-on Curriculum"</tspan></text>
        <text x="40" y="418"><tspan fill="#ff7b72">def</tspan> <tspan fill="#d2a8ff">dispatch_api_service</tspan><tspan fill="#c9d1d9">(</tspan><tspan fill="#ffa657">self, request_payload: dict</tspan><tspan fill="#c9d1d9">):</tspan></text>
        <text x="80" y="456"><tspan fill="#8b949e">"""Processes real-time backend logic with transactional Oracle SQL persistence"""</tspan></text>
        <text x="80" y="494"><tspan fill="#ff7b72">with</tspan> <tspan fill="#ffa657">transaction.atomic</tspan><tspan fill="#c9d1d9">():</tspan></text>
        <text x="120" y="532"><tspan fill="#79c0ff">record</tspan> <tspan fill="#ff7b72">=</tspan> <tspan fill="#ffa657">self.objects.create</tspan><tspan fill="#c9d1d9">(**request_payload)</tspan></text>
        <text x="120" y="570"><tspan fill="#ff7b72">return</tspan> <tspan fill="#ffa657">response.Response</tspan><tspan fill="#c9d1d9">({</tspan><tspan fill="#a5d6ff">"status"</tspan><tspan fill="#c9d1d9">: </tspan><tspan fill="#7ee787">200</tspan><tspan fill="#c9d1d9">, </tspan><tspan fill="#a5d6ff">"record_id"</tspan><tspan fill="#c9d1d9">: </tspan><tspan fill="#79c0ff">record.id</tspan><tspan fill="#c9d1d9">})</tspan></text>
        <text x="0" y="646"><tspan fill="#ff7b72">if</tspan> <tspan fill="#79c0ff">__name__</tspan> <tspan fill="#ff7b72">==</tspan> <tspan fill="#a5d6ff">'__main__'</tspan><tspan fill="#c9d1d9">:</tspan></text>
        <text x="40" y="684"><tspan fill="#d2a8ff">print</tspan><tspan fill="#c9d1d9">(</tspan><tspan fill="#a5d6ff">"QSpiders Python Full Stack Workstation Running (Django + React + Oracle)"</tspan><tspan fill="#c9d1d9">)</tspan></text>
        <text x="40" y="722"><tspan fill="#79c0ff">app</tspan> <tspan fill="#ff7b72">=</tspan> <tspan fill="#d2a8ff">PythonFullStackApplication</tspan><tspan fill="#c9d1d9">()</tspan></text>
        <text x="40" y="760"><tspan fill="#79c0ff">app.dispatch_api_service</tspan><tspan fill="#c9d1d9">({</tspan><tspan fill="#a5d6ff">"curriculum"</tspan><tspan fill="#c9d1d9">: </tspan><tspan fill="#a5d6ff">"Completed 1 Year Internship"</tspan><tspan fill="#c9d1d9">})</tspan></text>
      </g>
    </g>

    <!-- RIGHT: Server Telemetry & Tech Architecture Panel -->
    <g transform="translate(1240, 95)">
      <rect width="1040" height="1110" rx="18" fill="#070a0f" stroke="#30363d" stroke-width="1.5" />
      
      <!-- Panel Header -->
      <path d="M 0 18 Q 0 0 18 0 L 1022 0 Q 1040 0 1040 18 L 1040 48 L 0 48 Z" fill="#161b22" />
      <text x="28" y="30" fill="#8b949e" font-family="monospace" font-size="14">terminal: python manage.py runserver 0.0.0.0:8000 (Django 4.2)</text>

      <!-- Live Terminal Console Stream -->
      <g transform="translate(28, 80)" font-family="Consolas, monospace" font-size="16" fill="#c9d1d9">
        <text x="0" y="0" fill="#7ee787">&#10003; Python 3.11 Runtime: Initialized &amp; Active</text>
        <text x="0" y="32" fill="#79c0ff">[INFO] Django 4.2 REST Framework: Loaded 18 API Endpoints</text>
        <text x="0" y="64" fill="#ffd43b">[INFO] Oracle SQL Driver (cx_Oracle): Connected to Port 1521</text>
        <text x="0" y="96" fill="#58a6ff">[INFO] React.js UI Bundle: Vite HMR Ready (Compiled in 98ms)</text>
        <text x="0" y="128" fill="#e2c285">[AUTH] JWT Token Provider: Active Session Authenticated</text>
        <text x="0" y="170" fill="#8b949e">---------------------------------------------------------------</text>
        <text x="0" y="205" fill="#7ee787">POST /api/v1/auth/login 200 OK (12.4ms) [Token Generated]</text>
        <text x="0" y="237" fill="#7ee787">GET  /api/v1/products/list 200 OK (8.2ms) [Oracle SQL Cursor]</text>
        <text x="0" y="269" fill="#7ee787">POST /api/v1/orders/create 201 Created (19.1ms) [Atomic TX]</text>
        <text x="0" y="301" fill="#7ee787">GET  /api/v1/telemetry 200 OK (2.6ms) [Health Check Clean]</text>
        <text x="0" y="345" fill="#8b949e">---------------------------------------------------------------</text>
        <text x="0" y="380" fill="#e8cf9b">QSpiders 1-Year Comprehensive Internship Completed</text>
        <text x="0" y="412" fill="#8b949e">Core: HTML, CSS, JavaScript, Python, React, Django, Oracle SQL, REST</text>

        <!-- Visual Architecture Chips -->
        <g transform="translate(0, 460)">
          <rect width="180" height="40" rx="8" fill="#3776ab" fill-opacity="0.2" stroke="#3776ab" stroke-width="1.5" />
          <text x="24" y="25" fill="#79c0ff" font-size="14" font-weight="bold">PYTHON OOP</text>
        </g>
        <g transform="translate(200, 460)">
          <rect width="180" height="40" rx="8" fill="#238636" fill-opacity="0.2" stroke="#238636" stroke-width="1.5" />
          <text x="24" y="25" fill="#7ee787" font-size="14" font-weight="bold">DJANGO REST</text>
        </g>
        <g transform="translate(400, 460)">
          <rect width="170" height="40" rx="8" fill="#58a6ff" fill-opacity="0.2" stroke="#58a6ff" stroke-width="1.5" />
          <text x="24" y="25" fill="#a5d6ff" font-size="14" font-weight="bold">REACT.JS</text>
        </g>
        <g transform="translate(590, 460)">
          <rect width="190" height="40" rx="8" fill="#d29922" fill-opacity="0.2" stroke="#d29922" stroke-width="1.5" />
          <text x="24" y="25" fill="#ffd43b" font-size="14" font-weight="bold">ORACLE SQL</text>
        </g>
      </g>
    </g>

    <!-- Bottom Status Bar -->
    <g transform="translate(0, 1215)">
      <path d="M 0 0 L 2320 0 L 2320 23 Q 2320 45 2298 45 L 22 45 Q 0 45 0 23 Z" fill="#161b22" />
      <text x="32" y="28" fill="#7ee787" font-family="monospace" font-size="15">&#9679; QSpiders Python Full Stack Development Environment &#8212; Production Grade</text>
      <text x="1720" y="28" fill="#8b949e" font-family="monospace" font-size="15">UTF-8 &#8226; Python 3.11 &#8226; Django &#8226; React &#8226; Oracle SQL</text>
    </g>
  </g>
</svg>
`;

async function run() {
  const dest1 = 'public/images/qspiders-python-training-4k.jpg';
  const dest2 = 'public/images/qspiders-4k.jpg';

  const buf = await sharp(Buffer.from(svg))
    .jpeg({ quality: 96, chromaSubsampling: '4:4:4' })
    .toBuffer();

  fs.writeFileSync(dest1, buf);
  fs.writeFileSync(dest2, buf);
  console.log('Saved both', dest1, 'and', dest2, 'size:', buf.length);
}
run();

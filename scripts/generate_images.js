const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const width = 2560;
const height = 1440;

async function createPythonDevImage() {
  const svg = `
  <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#090d14" />
        <stop offset="50%" stop-color="#101726" />
        <stop offset="100%" stop-color="#080b10" />
      </linearGradient>
      <linearGradient id="goldGrad" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#c9a66b" />
        <stop offset="50%" stop-color="#e2c285" />
        <stop offset="100%" stop-color="#b08d4b" />
      </linearGradient>
    </defs>

    <!-- Background -->
    <rect width="100%" height="100%" fill="url(#bg)" />

    <!-- Ambient Grid -->
    <pattern id="grid" width="80" height="80" patternUnits="userSpaceOnUse">
      <path d="M 80 0 L 0 0 0 80" fill="none" stroke="#222f3e" stroke-width="1.2" stroke-opacity="0.3" />
    </pattern>
    <rect width="100%" height="100%" fill="url(#grid)" />

    <!-- Light Flares -->
    <circle cx="350" cy="250" r="450" fill="#3776ab" opacity="0.12" />
    <circle cx="2200" cy="1150" r="550" fill="#c9a66b" opacity="0.08" />

    <!-- Main IDE Window -->
    <g transform="translate(140, 100)">
      <!-- Frame -->
      <rect width="2280" height="1240" rx="20" fill="#0d1117" stroke="#30363d" stroke-width="2" />

      <!-- Title Bar -->
      <path d="M 0 20 Q 0 0 20 0 L 2260 0 Q 2280 0 2280 20 L 2280 65 L 0 65 Z" fill="#161b22" />
      
      <!-- Window Dots -->
      <circle cx="40" cy="32" r="8" fill="#ff5f56" />
      <circle cx="70" cy="32" r="8" fill="#ffbd2e" />
      <circle cx="100" cy="32" r="8" fill="#27c93f" />

      <!-- Tabs -->
      <g transform="translate(150, 12)">
        <rect width="320" height="42" rx="8" fill="#0d1117" stroke="#30363d" stroke-width="1" />
        <text x="25" y="27" fill="#ffd43b" font-family="monospace" font-weight="bold" font-size="16">py fullstack_app.py</text>
      </g>
      <g transform="translate(490, 12)">
        <rect width="280" height="42" rx="8" fill="#161b22" stroke="#21262d" stroke-width="1" />
        <text x="25" y="27" fill="#58a6ff" font-family="monospace" font-size="16">js App.jsx (React)</text>
      </g>
      <g transform="translate(790, 12)">
        <rect width="260" height="42" rx="8" fill="#161b22" stroke="#21262d" stroke-width="1" />
        <text x="25" y="27" fill="#e2c285" font-family="monospace" font-size="16">sql schema_oracle.sql</text>
      </g>

      <!-- Badge on top right -->
      <g transform="translate(1780, 12)">
        <rect width="450" height="42" rx="8" fill="#21262d" stroke="#c9a66b" stroke-width="1.5" />
        <text x="20" y="27" fill="#e2c285" font-family="monospace" font-size="15" font-weight="bold">QSPIDERS • PYTHON FULL STACK</text>
      </g>

      <!-- Editor Content Area -->
      <!-- Left Line Numbers -->
      <g transform="translate(30, 115)" fill="#484f58" font-family="monospace" font-size="19">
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
      </g>

      <!-- Code Text with Syntax Coloring -->
      <g transform="translate(90, 115)" font-family="Consolas, monospace" font-size="19">
        <text x="0" y="0"><tspan fill="#ff7b72">import</tspan> <tspan fill="#79c0ff">os, sys, json</tspan></text>
        <text x="0" y="38"><tspan fill="#ff7b72">from</tspan> <tspan fill="#79c0ff">django.db</tspan> <tspan fill="#ff7b72">import</tspan> <tspan fill="#ffa657">models, transaction</tspan></text>
        <text x="0" y="76"><tspan fill="#ff7b72">from</tspan> <tspan fill="#79c0ff">rest_framework</tspan> <tspan fill="#ff7b72">import</tspan> <tspan fill="#ffa657">viewsets, status, response</tspan></text>
        <text x="0" y="114"><tspan fill="#8b949e"># QSpiders Python Full Stack: Web Applications, Django &amp; REST API Logic</tspan></text>
        <text x="0" y="152"><tspan fill="#ff7b72">class</tspan> <tspan fill="#ffd43b" font-weight="bold">FullStackService</tspan><tspan fill="#c9d1d9">(</tspan><tspan fill="#ffa657">models.Model</tspan><tspan fill="#c9d1d9">):</tspan></text>
        <text x="40" y="190"><tspan fill="#79c0ff">title</tspan> <tspan fill="#ff7b72">=</tspan> <tspan fill="#ffa657">models.CharField</tspan><tspan fill="#c9d1d9">(</tspan><tspan fill="#7ee787">max_length=255</tspan><tspan fill="#c9d1d9">)</tspan></text>
        <text x="40" y="228"><tspan fill="#79c0ff">stack</tspan> <tspan fill="#ff7b72">=</tspan> <tspan fill="#a5d6ff">["Python", "Django", "React.js", "Oracle SQL", "REST API"]</tspan></text>
        <text x="40" y="266"><tspan fill="#79c0ff">status</tspan> <tspan fill="#ff7b72">=</tspan> <tspan fill="#a5d6ff">"PRODUCTION_READY"</tspan></text>
        <text x="40" y="342"><tspan fill="#ff7b72">def</tspan> <tspan fill="#d2a8ff">execute_backend_pipeline</tspan><tspan fill="#c9d1d9">(</tspan><tspan fill="#ffa657">self, payload: dict</tspan><tspan fill="#c9d1d9">):</tspan></text>
        <text x="80" y="380"><tspan fill="#8b949e">"""Dispatches transactional logic and performs real-time SQL sync"""</tspan></text>
        <text x="80" y="418"><tspan fill="#ff7b72">with</tspan> <tspan fill="#ffa657">transaction.atomic</tspan><tspan fill="#c9d1d9">():</tspan></text>
        <text x="120" y="456"><tspan fill="#79c0ff">record</tspan> <tspan fill="#ff7b72">=</tspan> <tspan fill="#ffa657">self.objects.create</tspan><tspan fill="#c9d1d9">(**payload)</tspan></text>
        <text x="120" y="494"><tspan fill="#ff7b72">return</tspan> <tspan fill="#ffa657">response.Response</tspan><tspan fill="#c9d1d9">({</tspan><tspan fill="#a5d6ff">"status"</tspan><tspan fill="#c9d1d9">: </tspan><tspan fill="#7ee787">200</tspan><tspan fill="#c9d1d9">, </tspan><tspan fill="#a5d6ff">"data"</tspan><tspan fill="#c9d1d9">: </tspan><tspan fill="#79c0ff">record.id</tspan><tspan fill="#c9d1d9">})</tspan></text>
        <text x="0" y="570"><tspan fill="#ff7b72">if</tspan> <tspan fill="#79c0ff">__name__</tspan> <tspan fill="#ff7b72">==</tspan> <tspan fill="#a5d6ff">'__main__'</tspan><tspan fill="#c9d1d9">:</tspan></text>
        <text x="40" y="608"><tspan fill="#d2a8ff">print</tspan><tspan fill="#c9d1d9">(</tspan><tspan fill="#a5d6ff">"⚡ Python Full Stack Server (Django + React + Oracle SQL + REST APIs)"</tspan><tspan fill="#c9d1d9">)</tspan></text>
        <text x="40" y="646"><tspan fill="#79c0ff">app</tspan> <tspan fill="#ff7b72">=</tspan> <tspan fill="#d2a8ff">FullStackService</tspan><tspan fill="#c9d1d9">()</tspan></text>
        <text x="40" y="684"><tspan fill="#79c0ff">app.execute_backend_pipeline</tspan><tspan fill="#c9d1d9">({</tspan><tspan fill="#a5d6ff">"module"</tspan><tspan fill="#c9d1d9">: </tspan><tspan fill="#a5d6ff">"QSpiders 1-Year Curriculum"</tspan><tspan fill="#c9d1d9">})</tspan></text>
      </g>

      <!-- High-Tech Interactive Terminal Panel -->
      <g transform="translate(1220, 100)">
        <rect width="1020" height="1080" rx="14" fill="#080b10" stroke="#30363d" stroke-width="1.5" />
        <!-- Terminal Header -->
        <path d="M 0 14 Q 0 0 14 0 L 1006 0 Q 1020 0 1020 14 L 1020 44 L 0 44 Z" fill="#161b22" />
        <text x="25" y="28" fill="#8b949e" font-family="monospace" font-size="14">terminal: python manage.py runserver 0.0.0.0:8000</text>
        
        <!-- Terminal Logs -->
        <g transform="translate(25, 75)" font-family="Consolas, monospace" font-size="16" fill="#c9d1d9">
          <text x="0" y="0" fill="#7ee787">✓ Python 3.11 Runtime: Active &amp; Initialized</text>
          <text x="0" y="32" fill="#79c0ff">[INFO] Django 4.2 Application Framework: ONLINE</text>
          <text x="0" y="64" fill="#79c0ff">[INFO] Oracle SQL Relational Driver: CONNECTED (Port 1521)</text>
          <text x="0" y="96" fill="#ffd43b">[INFO] React.js Component Pipeline: COMPILED in 120ms</text>
          <text x="0" y="128" fill="#e2c285">[INFO] REST API Gateway: 14 Endpoints Active</text>
          <text x="0" y="170" fill="#8b949e">-------------------------------------------------------------</text>
          <text x="0" y="205" fill="#7ee787">POST /api/v1/user/auth 200 OK (11.2ms) [Token Issued]</text>
          <text x="0" y="237" fill="#7ee787">GET  /api/v1/products 200 OK (6.8ms) [Oracle SQL Query]</text>
          <text x="0" y="269" fill="#7ee787">POST /api/v1/orders/create 201 Created (18.4ms) [Atomic TX]</text>
          <text x="0" y="301" fill="#7ee787">GET  /api/v1/status 200 OK (2.1ms) [Health Check Clean]</text>
          <text x="0" y="345" fill="#8b949e">-------------------------------------------------------------</text>
          <text x="0" y="380" fill="#e2c285">QSpiders 1-Year Comprehensive Curriculum Accomplished</text>
          <text x="0" y="412" fill="#8b949e">HTML, CSS, JavaScript, Python, React, Django, Oracle SQL, REST API</text>
          
          <!-- Visual Tech Pills in Terminal -->
          <g transform="translate(0, 460)">
            <rect width="180" height="38" rx="8" fill="#238636" fill-opacity="0.2" stroke="#238636" />
            <text x="25" y="24" fill="#7ee787" font-size="14" font-weight="bold">PYTHON OOP</text>
          </g>
          <g transform="translate(200, 460)">
            <rect width="160" height="38" rx="8" fill="#388bfd" fill-opacity="0.2" stroke="#388bfd" />
            <text x="25" y="24" fill="#79c0ff" font-size="14" font-weight="bold">DJANGO API</text>
          </g>
          <g transform="translate(380, 460)">
            <rect width="160" height="38" rx="8" fill="#a371f7" fill-opacity="0.2" stroke="#a371f7" />
            <text x="25" y="24" fill="#d2a8ff" font-size="14" font-weight="bold">REACT.JS</text>
          </g>
          <g transform="translate(560, 460)">
            <rect width="180" height="38" rx="8" fill="#d29922" fill-opacity="0.2" stroke="#d29922" />
            <text x="25" y="24" fill="#e2c285" font-size="14" font-weight="bold">ORACLE SQL</text>
          </g>
        </g>
      </g>

      <!-- Bottom Status Bar -->
      <g transform="translate(0, 1195)">
        <path d="M 0 0 L 2280 0 L 2280 25 Q 2280 45 2260 45 L 20 45 Q 0 45 0 25 Z" fill="#161b22" />
        <text x="30" y="28" fill="#7ee787" font-family="monospace" font-size="15">● Python Full Stack Workstation — Clean Build 0 Errors</text>
        <text x="1750" y="28" fill="#8b949e" font-family="monospace" font-size="15">UTF-8 • Python 3.11 • Spaces: 4 • Git (main)</text>
      </g>
    </g>
  </svg>
  `;

  const buf = Buffer.from(svg);
  await sharp(buf)
    .jpeg({ quality: 96 })
    .toFile('public/images/qspiders-4k.jpg');
  console.log('Saved public/images/qspiders-4k.jpg successfully');
}

async function createKeyloggerImage() {
  const svg = `
  <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="bgKey" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#080c12" />
        <stop offset="50%" stop-color="#0f141c" />
        <stop offset="100%" stop-color="#05080c" />
      </linearGradient>
      <linearGradient id="cyberGreen" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#00f2fe" />
        <stop offset="100%" stop-color="#4facfe" />
      </linearGradient>
    </defs>

    <!-- Background -->
    <rect width="100%" height="100%" fill="url(#bgKey)" />

    <!-- Matrix Pattern Grid -->
    <pattern id="matrixGrid" width="60" height="60" patternUnits="userSpaceOnUse">
      <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#16222f" stroke-width="1.2" stroke-opacity="0.4" />
    </pattern>
    <rect width="100%" height="100%" fill="url(#matrixGrid)" />

    <!-- Ambient Glow -->
    <circle cx="400" cy="300" r="450" fill="#00f2fe" opacity="0.08" />
    <circle cx="2100" cy="1100" r="500" fill="#c9a66b" opacity="0.07" />

    <!-- Main Security Console Frame -->
    <g transform="translate(140, 100)">
      <rect width="2280" height="1240" rx="20" fill="#0b0f17" stroke="#1e293b" stroke-width="2" />

      <!-- Top Title Bar -->
      <path d="M 0 20 Q 0 0 20 0 L 2260 0 Q 2280 0 2280 20 L 2280 65 L 0 65 Z" fill="#131b26" />
      <circle cx="40" cy="32" r="8" fill="#ff5f56" />
      <circle cx="70" cy="32" r="8" fill="#ffbd2e" />
      <circle cx="100" cy="32" r="8" fill="#27c93f" />

      <g transform="translate(150, 12)">
        <rect width="360" height="42" rx="8" fill="#0b0f17" stroke="#1e293b" stroke-width="1" />
        <text x="25" y="27" fill="#00f2fe" font-family="monospace" font-weight="bold" font-size="16">py keylogger_utility.py</text>
      </g>
      <g transform="translate(530, 12)">
        <rect width="320" height="42" rx="8" fill="#131b26" stroke="#1e293b" stroke-width="1" />
        <text x="25" y="27" fill="#8b949e" font-family="monospace" font-size="16">sec event_crypto.py</text>
      </g>

      <g transform="translate(1700, 12)">
        <rect width="530" height="42" rx="8" fill="#16222f" stroke="#00f2fe" stroke-width="1.5" />
        <text x="20" y="27" fill="#00f2fe" font-family="monospace" font-size="15" font-weight="bold">PYTHON SECURITY &amp; MONITORING UTILITY</text>
      </g>

      <!-- Left Python Source Code Panel -->
      <g transform="translate(30, 115)" fill="#484f58" font-family="monospace" font-size="19">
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
      </g>

      <g transform="translate(90, 115)" font-family="Consolas, monospace" font-size="19">
        <text x="0" y="0"><tspan fill="#ff7b72">import</tspan> <tspan fill="#79c0ff">os, smtplib, threading</tspan></text>
        <text x="0" y="38"><tspan fill="#ff7b72">from</tspan> <tspan fill="#79c0ff">pynput</tspan> <tspan fill="#ff7b72">import</tspan> <tspan fill="#ffa657">keyboard</tspan></text>
        <text x="0" y="76"><tspan fill="#ff7b72">from</tspan> <tspan fill="#79c0ff">cryptography.fernet</tspan> <tspan fill="#ff7b72">import</tspan> <tspan fill="#ffa657">Fernet</tspan></text>
        <text x="0" y="114"><tspan fill="#8b949e"># Python Keystroke Logging &amp; Network Security Analysis Utility</tspan></text>
        <text x="0" y="152"><tspan fill="#ff7b72">class</tspan> <tspan fill="#00f2fe" font-weight="bold">SecureKeylogger</tspan><tspan fill="#c9d1d9">:</tspan></text>
        <text x="40" y="190"><tspan fill="#ff7b72">def</tspan> <tspan fill="#d2a8ff">__init__</tspan><tspan fill="#c9d1d9">(</tspan><tspan fill="#ffa657">self, report_interval: int = 60</tspan><tspan fill="#c9d1d9">):</tspan></text>
        <text x="80" y="228"><tspan fill="#79c0ff">self.log</tspan> <tspan fill="#ff7b72">=</tspan> <tspan fill="#a5d6ff">""</tspan></text>
        <text x="80" y="266"><tspan fill="#79c0ff">self.cipher</tspan> <tspan fill="#ff7b72">=</tspan> <tspan fill="#ffa657">Fernet</tspan><tspan fill="#c9d1d9">(</tspan><tspan fill="#ffa657">Fernet.generate_key</tspan><tspan fill="#c9d1d9">())</tspan></text>
        <text x="80" y="304"><tspan fill="#79c0ff">self.interval</tspan> <tspan fill="#ff7b72">=</tspan> <tspan fill="#7ee787">report_interval</tspan></text>
        <text x="40" y="380"><tspan fill="#ff7b72">def</tspan> <tspan fill="#d2a8ff">on_press</tspan><tspan fill="#c9d1d9">(</tspan><tspan fill="#ffa657">self, key</tspan><tspan fill="#c9d1d9">):</tspan></text>
        <text x="80" y="418"><tspan fill="#ff7b72">try</tspan><tspan fill="#c9d1d9">:</tspan></text>
        <text x="120" y="456"><tspan fill="#79c0ff">self.log</tspan> <tspan fill="#ff7b72">+=</tspan> <tspan fill="#d2a8ff">str</tspan><tspan fill="#c9d1d9">(</tspan><tspan fill="#79c0ff">key.char</tspan><tspan fill="#c9d1d9">)</tspan></text>
        <text x="80" y="494"><tspan fill="#ff7b72">except</tspan> <tspan fill="#ffa657">AttributeError</tspan><tspan fill="#c9d1d9">:</tspan></text>
        <text x="120" y="532"><tspan fill="#79c0ff">self.log</tspan> <tspan fill="#ff7b72">+=</tspan> <tspan fill="#a5d6ff">f" [{key}] "</tspan></text>
        <text x="40" y="608"><tspan fill="#ff7b72">def</tspan> <tspan fill="#d2a8ff">encrypt_and_dispatch</tspan><tspan fill="#c9d1d9">(</tspan><tspan fill="#ffa657">self</tspan><tspan fill="#c9d1d9">):</tspan></text>
        <text x="80" y="646"><tspan fill="#79c0ff">encrypted_payload</tspan> <tspan fill="#ff7b72">=</tspan> <tspan fill="#79c0ff">self.cipher.encrypt</tspan><tspan fill="#c9d1d9">(</tspan><tspan fill="#79c0ff">self.log.encode</tspan><tspan fill="#c9d1d9">())</tspan></text>
        <text x="80" y="684"><tspan fill="#8b949e"># Secure background socket transmission / encrypted storage</tspan></text>
      </g>

      <!-- Right Cybersecurity Telemetry & Live Hooking Console -->
      <g transform="translate(1220, 100)">
        <rect width="1020" height="1080" rx="14" fill="#070a0f" stroke="#1e293b" stroke-width="1.5" />
        <path d="M 0 14 Q 0 0 14 0 L 1006 0 Q 1020 0 1020 14 L 1020 44 L 0 44 Z" fill="#111827" />
        <text x="25" y="28" fill="#00f2fe" font-family="monospace" font-size="14">SECURITY TELEMETRY: EVENT_HOOK ACTIVE</text>

        <g transform="translate(25, 75)" font-family="Consolas, monospace" font-size="16" fill="#c9d1d9">
          <text x="0" y="0" fill="#00f2fe">● System Daemon: PID 4821 [LOW_CPU_STEALTH]</text>
          <text x="0" y="32" fill="#7ee787">✓ OS Hook: Windows RawInput Keyboard Listener Hooked</text>
          <text x="0" y="64" fill="#79c0ff">[CRYPTO] AES-256 / Fernet Key Exchange Initialized</text>
          <text x="0" y="96" fill="#ffd43b">[BUFFER] 1,420 keystrokes buffered in memory queue</text>
          <text x="0" y="140" fill="#8b949e">-------------------------------------------------------------</text>
          <text x="0" y="175" fill="#e2c285">TELEMETRY DECRYPTED EVENT SAMPLES:</text>
          <text x="0" y="210" fill="#00f2fe">[EVENT 01] Key.ctrl_l + [c] -> Event Type: CLIPBOARD_COPY</text>
          <text x="0" y="242" fill="#00f2fe">[EVENT 02] Window Focus: 'Developer Terminal - bash'</text>
          <text x="0" y="274" fill="#00f2fe">[EVENT 03] String Input: 'python project_diagnostics.py'</text>
          <text x="0" y="306" fill="#7ee787">[DISPATCH] Encrypted Payload Transmitted over TLS (256 bytes)</text>
          <text x="0" y="350" fill="#8b949e">-------------------------------------------------------------</text>
          <text x="0" y="390" fill="#c9a66b">Keylogger Architecture built with Python OOP &amp; Network Sockets</text>
          <text x="0" y="422" fill="#8b949e">Features: Event Hooking, Payload Encryption, Multi-threading, SMTP</text>

          <g transform="translate(0, 460)">
            <rect width="180" height="38" rx="8" fill="#00f2fe" fill-opacity="0.15" stroke="#00f2fe" />
            <text x="25" y="24" fill="#00f2fe" font-size="14" font-weight="bold">EVENT HOOK</text>
          </g>
          <g transform="translate(200, 460)">
            <rect width="180" height="38" rx="8" fill="#238636" fill-opacity="0.2" stroke="#238636" />
            <text x="25" y="24" fill="#7ee787" font-size="14" font-weight="bold">AES-256 CRYPTO</text>
          </g>
          <g transform="translate(400, 460)">
            <rect width="180" height="38" rx="8" fill="#a371f7" fill-opacity="0.2" stroke="#a371f7" />
            <text x="25" y="24" fill="#d2a8ff" font-size="14" font-weight="bold">STEALTH DAEMON</text>
          </g>
        </g>
      </g>

      <!-- Bottom Bar -->
      <g transform="translate(0, 1195)">
        <path d="M 0 0 L 2280 0 L 2280 25 Q 2280 45 2260 45 L 20 45 Q 0 45 0 25 Z" fill="#131b26" />
        <text x="30" y="28" fill="#00f2fe" font-family="monospace" font-size="15">● Python Security Utility Daemon Active — Listening to OS Hook</text>
        <text x="1750" y="28" fill="#8b949e" font-family="monospace" font-size="15">Encrypted • Pynput • SMTP Dispatch • Python 3</text>
      </g>
    </g>
  </svg>
  `;

  const buf = Buffer.from(svg);
  await sharp(buf)
    .jpeg({ quality: 96 })
    .toFile('public/images/keylogger-4k.jpg');
  console.log('Saved public/images/keylogger-4k.jpg successfully');
}

async function run() {
  await createPythonDevImage();
  await createKeyloggerImage();
}
run();

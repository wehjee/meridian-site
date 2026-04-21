// Meridian microsite — all content + interactivity in one file.
// Editorial healthcare design. No third-party UI libs.

(() => {
  const $ = (s, r=document) => r.querySelector(s);
  const $$ = (s, r=document) => [...r.querySelectorAll(s)];
  const app = $('#app');

  // ---- content ---------------------------------------------------------
  const HEADLINES = [
    { s: 'Coverage that<br/>meets you <em>where</em><br/><em>care</em> happens' },
    { s: 'Plans, doctors,<br/>pharmacy — one card,<br/><em>one number</em> to call' },
    { s: 'Benefits that work<br/>quietly in the<br/><em>background</em> of life' }
  ];

  const PILLARS = [
    { n:'01', t:'Plans & Coverage', items:[
      'Medical, dental, vision, and pharmacy plans built around how you actually live',
      'Plain-English benefit summaries — no 47-page footnotes, no surprise exclusions',
      'Individual, family, and employer-sponsored options on one member platform',
    ]},
    { n:'02', t:'Provider Network', items:[
      'In-network access to 1.7M+ doctors, specialists, and clinics across all 50 states',
      'Telehealth, urgent care, and same-week specialist visits when you need them',
      'Centers of excellence and integrated health systems for complex and specialty care',
    ]},
    { n:'03', t:'Pharmacy & Rx', items:[
      'Prescription coverage with transparent pricing before you ever fill',
      'Mail-order and 90-day refills for the maintenance medications you rely on',
      'Specialty pharmacy support for chronic, rare, and high-touch conditions',
    ]},
    { n:'04', t:'Care & Wellness', items:[
      'Preventive care, screenings, and annual physicals at no additional cost',
      'Behavioral health, maternity, and chronic-condition programs included in every plan',
      'A dedicated care team — real people, shared records, fewer calls passed around',
    ]},
  ];

  const DEMOS = [
    { tag:'Members · 001', t:'For individuals and families', p:'Plans, pharmacy, and a real care team in one place. One ID card, one number to call, one team that actually knows your history.' },
    { tag:'Employers · 002', t:'For employer groups', p:'Group plans that keep your people healthy and your HR team sane. Transparent pricing, simple enrollment, member support that shows up.' },
    { tag:'Medicare · 003', t:'Medicare Advantage', p:'More than original Medicare. Vision, dental, hearing, wellness, and pharmacy — in one plan designed around how people actually live.' },
  ];

  const ARCH = [
    { idx:'I',   t:'Enroll',  body:'Pick a plan in minutes — with a licensed advisor on the line if you want one.', chips:['Quote','Compare','Apply','Advisor'] },
    { idx:'II',  t:'Access',  body:'Digital ID card, provider finder, and scheduled visits from day one of coverage.', chips:['ID card','Finder','Booking'] },
    { idx:'III', t:'Use',     body:'Visits, prescriptions, and claims tracked end to end — no surprise bills, ever.', chips:['Claims','Rx','Billing','EOB'] },
    { idx:'IV',  t:'Support', body:'A care team, not a call center. Shared records, fewer handoffs, real people.', chips:['Care team','Nurse line','Advocacy'] },
  ];

  const TEAM = [
    { name:'Ines Marchetti',     role:'CEO',                         bio:'Former COO of a regional health system. Believes insurance should feel like a concierge, not a gatekeeper.', links:['note','x'] },
    { name:'Dara Okonjo',        role:'Chief Medical Officer',       bio:'Practicing internist for twelve years. Writes the clinical policies and reviews every appeal herself.',       links:['note','x'] },
    { name:'Henrik Vogel',       role:'VP Provider Network',         bio:'Built narrow-network products with integrated health systems. Allergic to surprise out-of-network bills.',   links:['note']      },
    { name:'Priya Ranganathan',  role:'Chief Technology Officer',    bio:'Distributed systems at scale. Spent years making benefits engines that actually finish the math on time.', links:['note','x'] },
    { name:'Jonas Lindqvist',    role:'Head of Member Experience',   bio:'ID cards, EOBs, and the quiet parts of the member journey. Formerly consumer banking design.',                links:['note']      },
    { name:'Amelia Park',        role:'VP Employer Solutions',       bio:'Takes new employer groups from signed paperwork to ID cards in hand in under two weeks.',                    links:['note','x'] },
    { name:'Rafael Costa',       role:'Head of Clinical Programs',   bio:'Behavioral health, chronic-condition management, and anything that keeps members out of the ER.',            links:['note']      },
    { name:'Saoirse Byrne',      role:'VP Medicare & Government',    bio:'Works with CMS, state programs, and the members who depend on getting this exactly right.',                  links:['note','x'] },
  ];

  // ---- SVG system ------------------------------------------------------
  // One grammar across hero, demo cards, and architecture:
  //   • stroke-width: 1.25 (scales with element size where needed)
  //   • stroke-linecap/linejoin: round everywhere
  //   • stroke: var(--ink-3)  — slate-700
  //   • accent: var(--ink-2)  — sage-600
  //   • fill for bodies: color-mix sage at 6% / 10% / 14% for depth tiers

  const STROKE = 'var(--ink-3)';
  const ACCENT = 'var(--ink-2)';
  const FILL_SOFT = 'color-mix(in oklab, var(--ink-2) 6%, transparent)';
  const FILL_MED  = 'color-mix(in oklab, var(--ink-2) 10%, transparent)';
  const FILL_DEEP = 'color-mix(in oklab, var(--ink-2) 14%, transparent)';

  // Hero — four layered coverage planes. Each plane holds one confident,
  // minimal mark centered on its surface. Active (first) plane gets the
  // quietest possible accent: a subtle sage fill and a solid label marker.
  function heroDiagram(mode='exploded'){
    const W = 520, H = 620;
    const cx = 230;
    const layers = mode === 'exploded' ? [110, 255, 400, 545] : [295, 370, 445, 520];
    const labels = ['ENROLL', 'ACCESS', 'USE', 'SUPPORT'];

    // Elegant rhombus plane — thinner strokes, subtle depth via opacity
    const plane = (y, active=false) => `
      <polygon points="${cx-150},${y} ${cx},${y-26} ${cx+150},${y} ${cx},${y+26}"
        fill="${active ? FILL_SOFT : 'none'}"
        stroke="${STROKE}" stroke-width="0.9" stroke-linejoin="round"
        opacity="${active ? 1 : 0.75}"/>
      <polyline points="${cx-150},${y} ${cx},${y+26} ${cx+150},${y}"
        fill="none" stroke="${STROKE}" stroke-width="0.7"
        opacity="${active ? 0.32 : 0.18}" stroke-linejoin="round"/>
    `;

    // 1. Enroll — small sage pill with a quiet check (you're covered)
    const markEnroll = (y) => `
      <g stroke-linecap="round" stroke-linejoin="round">
        <rect x="${cx-32}" y="${y-7}" width="64" height="14" rx="7" fill="${ACCENT}" stroke="none"/>
        <path d="M${cx-8} ${y-1} L${cx-3} ${y+4} L${cx+9} ${y-5}"
          fill="none" stroke="var(--bg)" stroke-width="1.6"/>
      </g>`;

    // 2. Access — four provider dots, thin connecting lines, one hub
    const markAccess = (y) => {
      const nodes = [
        {x:cx-46, y:y-2}, {x:cx-14, y:y-12}, {x:cx+16, y:y+4}, {x:cx+46, y:y-6}
      ];
      const edges = [[0,1],[1,2],[2,3],[1,3]];
      return `
        <g stroke-linecap="round">
          ${edges.map(([a,b]) => `<line x1="${nodes[a].x}" y1="${nodes[a].y}" x2="${nodes[b].x}" y2="${nodes[b].y}"
            stroke="${STROKE}" stroke-width="0.8" opacity=".45"/>`).join('')}
        </g>
        ${nodes.map((n,i) => `<circle cx="${n.x}" cy="${n.y}" r="${i===1?4:3}" fill="${ACCENT}"/>`).join('')}
        <circle cx="${nodes[1].x}" cy="${nodes[1].y}" r="8"
          fill="none" stroke="${ACCENT}" stroke-width="0.8" opacity=".35"/>
      `;
    };

    // 3. Use — clinical pulse across the plane, end markers
    const markUse = (y) => `
      <g fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path d="M${cx-56} ${y} L${cx-24} ${y} L${cx-14} ${y-14} L${cx-2} ${y+12} L${cx+8} ${y-8} L${cx+18} ${y} L${cx+56} ${y}"
          stroke="${ACCENT}" stroke-width="1.5"/>
        <circle cx="${cx-56}" cy="${y}" r="2" fill="${ACCENT}"/>
        <circle cx="${cx+56}" cy="${y}" r="2" fill="${ACCENT}"/>
      </g>`;

    // 4. Support — three team nodes overlapping quietly, one accented
    const markSupport = (y) => `
      <g stroke-linejoin="round">
        <circle cx="${cx-20}" cy="${y-2}" r="8" fill="var(--bg)" stroke="${STROKE}" stroke-width="0.9"/>
        <circle cx="${cx+20}" cy="${y-2}" r="8" fill="var(--bg)" stroke="${STROKE}" stroke-width="0.9"/>
        <circle cx="${cx}"    cy="${y-4}" r="9" fill="${ACCENT}"/>
      </g>`;

    // Quiet dashed spine tying layers together
    const spine = `
      <line x1="${cx}" y1="${layers[0]-40}" x2="${cx}" y2="${layers[3]+40}"
        stroke="${STROKE}" stroke-width="0.6" opacity=".15" stroke-dasharray="1 6"/>
    `;

    // Leader line from plane right-edge to label on the right
    const leader = (y, text, active=false) => `
      <line x1="${cx+158}" y1="${y}" x2="${W-102}" y2="${y}"
        stroke="${STROKE}" stroke-width="0.6" opacity=".4"/>
      <circle cx="${W-100}" cy="${y}" r="${active?2.4:2}"
        fill="${active?ACCENT:'var(--bg)'}" stroke="${ACCENT}" stroke-width="1"/>
      <text x="${W-88}" y="${y+3.2}" font-family="IBM Plex Mono, monospace"
        font-size="9" letter-spacing="1.8"
        fill="${active?'var(--ink-2)':'var(--ink-3)'}">${text}</text>
    `;

    const marks = [markEnroll, markAccess, markUse, markSupport];

    return `
      <svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg"
        width="100%" height="100%" preserveAspectRatio="xMidYMid meet">
        ${spine}
        ${layers.map((y, i) => `
          <g>${plane(y, i===0)}${marks[i](y)}</g>
        `).join('')}
        ${layers.map((y, i) => leader(y, labels[i], i===0)).join('')}
      </svg>`;
  }

  // Demo card glyphs — 88×88, refined and unified
  const glyphs = {
    // Members: ID card with avatar + text lines, subtle shadow card
    member: `<svg viewBox="0 0 88 88" width="88" height="88">
      <g fill="none" stroke="${STROKE}" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round">
        <rect x="10" y="22" width="68" height="44" rx="6" fill="${FILL_SOFT}"/>
        <rect x="14" y="28" width="68" height="44" rx="6" fill="none" opacity=".35"/>
        <circle cx="26" cy="44" r="7" fill="${ACCENT}" stroke="none"/>
        <path d="M16 60 Q16 52 26 52 Q36 52 36 60" stroke="${ACCENT}" stroke-width="1.5"/>
        <line x1="44" y1="38" x2="70" y2="38"/>
        <line x1="44" y1="46" x2="66" y2="46" opacity=".55"/>
        <line x1="44" y1="56" x2="70" y2="56" opacity=".55"/>
        <line x1="44" y1="62" x2="60" y2="62" opacity=".55"/>
      </g></svg>`,

    // Employers: cluster of 3 buildings with tidy windows — simple iconic form
    employer: `<svg viewBox="0 0 88 88" width="88" height="88">
      <g fill="none" stroke="${STROKE}" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round">
        <rect x="8"  y="32" width="22" height="38" rx="2" fill="${FILL_SOFT}"/>
        <rect x="33" y="18" width="22" height="52" rx="2" fill="${FILL_MED}"/>
        <rect x="58" y="40" width="22" height="30" rx="2" fill="${FILL_SOFT}"/>
        <g stroke-width="1" opacity=".45">
          <line x1="14" y1="40" x2="18" y2="40"/>
          <line x1="20" y1="40" x2="24" y2="40"/>
          <line x1="14" y1="48" x2="18" y2="48"/>
          <line x1="20" y1="48" x2="24" y2="48"/>
          <line x1="14" y1="56" x2="18" y2="56"/>
          <line x1="20" y1="56" x2="24" y2="56"/>
          <line x1="39" y1="26" x2="43" y2="26"/>
          <line x1="45" y1="26" x2="49" y2="26"/>
          <line x1="39" y1="34" x2="43" y2="34"/>
          <line x1="45" y1="34" x2="49" y2="34"/>
          <line x1="39" y1="42" x2="43" y2="42"/>
          <line x1="45" y1="42" x2="49" y2="42"/>
          <line x1="39" y1="50" x2="43" y2="50"/>
          <line x1="45" y1="50" x2="49" y2="50"/>
          <line x1="39" y1="58" x2="43" y2="58"/>
          <line x1="45" y1="58" x2="49" y2="58"/>
          <line x1="64" y1="48" x2="68" y2="48"/>
          <line x1="70" y1="48" x2="74" y2="48"/>
          <line x1="64" y1="56" x2="68" y2="56"/>
          <line x1="70" y1="56" x2="74" y2="56"/>
        </g>
        <line x1="4" y1="70" x2="84" y2="70" stroke="${ACCENT}" opacity=".35"/>
      </g></svg>`,

    // Medicare: shield with medical cross — quiet, protective
    medicare: `<svg viewBox="0 0 88 88" width="88" height="88">
      <g fill="none" stroke="${STROKE}" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round">
        <path d="M44 10 L70 19 L70 44 Q70 62 44 76 Q18 62 18 44 L18 19 Z" fill="${FILL_SOFT}"/>
        <path d="M44 30 L44 56 M31 43 L57 43" stroke="${ACCENT}" stroke-width="2.2" stroke-linecap="round"/>
      </g></svg>`
  };

  // Architecture row glyphs — smaller versions of the hero story
  const archGlyphs = {
    enroll: `<svg viewBox="0 0 110 90">
      <g fill="none" stroke="${STROKE}" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round">
        <rect x="16" y="20" width="78" height="46" rx="5" fill="${FILL_SOFT}"/>
        <line x1="16" y1="32" x2="94" y2="32"/>
        <circle cx="28" cy="48" r="4.5" fill="${ACCENT}" stroke="none"/>
        <line x1="40" y1="46" x2="66" y2="46" opacity=".5"/>
        <line x1="40" y1="54" x2="58" y2="54" opacity=".5"/>
        <path d="M72 52 L78 58 L90 44" stroke="${ACCENT}" stroke-width="1.6"/>
      </g></svg>`,

    access: `<svg viewBox="0 0 110 90">
      <g fill="none" stroke="${STROKE}" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round">
        <line x1="26" y1="30" x2="82" y2="28" opacity=".55"/>
        <line x1="26" y1="30" x2="54" y2="64" opacity=".55"/>
        <line x1="82" y1="28" x2="54" y2="64" opacity=".55"/>
        <circle cx="26" cy="30" r="5.5" fill="var(--bg)"/>
        <circle cx="82" cy="28" r="5" fill="var(--bg)"/>
        <circle cx="54" cy="64" r="6.5" fill="var(--bg)"/>
        <circle cx="26" cy="30" r="2.5" fill="${ACCENT}" stroke="none"/>
        <circle cx="82" cy="28" r="2.5" fill="${ACCENT}" stroke="none"/>
        <circle cx="54" cy="64" r="3"   fill="${ACCENT}" stroke="none"/>
      </g></svg>`,

    use: `<svg viewBox="0 0 110 90">
      <g fill="none" stroke="${STROKE}" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round">
        <rect x="12" y="28" width="86" height="34" rx="4" fill="${FILL_SOFT}"/>
        <path d="M18 45 L34 45 L42 30 L52 60 L60 36 L66 45 L92 45"
          stroke="${ACCENT}" stroke-width="1.7"/>
      </g></svg>`,

    support: `<svg viewBox="0 0 110 90">
      <g fill="none" stroke="${STROKE}" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round">
        <path d="M14 22 Q14 16 20 16 L90 16 Q96 16 96 22 L96 50 Q96 56 90 56 L44 56 L32 68 L32 56 L20 56 Q14 56 14 50 Z"
          fill="${FILL_SOFT}"/>
        <circle cx="40" cy="36" r="2.6" fill="${ACCENT}" stroke="none"/>
        <circle cx="55" cy="36" r="2.6" fill="${ACCENT}" stroke="none"/>
        <circle cx="70" cy="36" r="2.6" fill="${ACCENT}" stroke="none"/>
      </g></svg>`
  };

  // Thin horizontal flow line beneath the architecture row
  const archFlow = () => `
    <svg viewBox="0 0 1200 60" width="100%" height="60" preserveAspectRatio="none">
      <g fill="none" stroke="${STROKE}" stroke-width="0.9" stroke-linecap="round">
        <line x1="20" y1="30" x2="1180" y2="30" stroke-dasharray="2 5" opacity=".45"/>
        ${[150,450,750,1050].map(x => `
          <circle cx="${x}" cy="30" r="5" fill="var(--bg)"/>
          <circle cx="${x}" cy="30" r="5" opacity=".55"/>
          <circle cx="${x}" cy="30" r="1.8" fill="${ACCENT}" stroke="none"/>
        `).join('')}
        ${[300,600,900].map(x => `
          <path d="M ${x-6} 25 L ${x+2} 30 L ${x-6} 35" stroke="${ACCENT}" stroke-width="1.2" stroke-linejoin="round" opacity=".85"/>
        `).join('')}
      </g>
    </svg>`;

  // ---- render ----------------------------------------------------------
  function render(state){
    app.innerHTML = `
      <section class="hero" data-screen-label="01 Hero">
        <div class="eyebrow">
          <span class="node"></span>
          <span class="mono">Medical · Dental · Vision · Pharmacy</span>
          <span class="hatch"></span>
          <span class="mono" style="color:var(--ink-4)">Plan year 2026</span>
        </div>
        <div class="hero-grid">
          <div class="hero-left">
            <h1 class="display" id="headline">${HEADLINES[state.headline].s}</h1>
            <p class="subhead">One ID card for medical, dental, vision, and pharmacy — backed by a care team that knows your history. For individuals, families, and employers across all 50 states.</p>
            <a href="#" class="cta">
              <span>Find a plan</span>
              <span class="chev">›</span>
            </a>
          </div>
          <div class="hero-right">
            <div class="diagram-wrap" id="hero-diagram">${heroDiagram(state.diagram)}</div>
          </div>
        </div>
      </section>

      <section class="pillars" id="pillars" data-screen-label="02 Pillars">
        <div class="eyebrow">
          <span class="node"></span>
          <span class="mono">What's covered</span>
          <span class="hatch"></span>
        </div>
        <div class="sect-head">
          <div class="kicker">§ 02 / Coverage</div>
          <h2>Four pillars of care. One card, one team, one experience.</h2>
        </div>
        <div class="accordion" id="acc">
          ${PILLARS.map((p, i) => `
            <div class="acc-item" data-open="${i===0}">
              <button class="acc-btn" aria-expanded="${i===0}" aria-controls="p-${i}">
                <span class="num">${p.n}</span>
                <span class="title">${p.t}</span>
                <span class="chev">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"><path d="M3 5 L7 9 L11 5"/></svg>
                </span>
              </button>
              <div class="acc-panel" id="p-${i}" role="region">
                <ul>
                  ${p.items.map(x => `<li>${x}</li>`).join('')}
                </ul>
              </div>
            </div>
          `).join('')}
        </div>
      </section>

      <section class="demos" id="demos" data-screen-label="03 Who we serve">
        <div class="eyebrow">
          <span class="node"></span>
          <span class="mono">Who we serve</span>
          <span class="hatch"></span>
        </div>
        <div class="sect-head">
          <div class="kicker">§ 03 / Members & groups</div>
          <h2>Meridian works for individuals, families, and employers.</h2>
        </div>
        <div class="demo-grid">
          ${DEMOS.map((d, i) => `
            <div class="demo-card">
              <div class="glyph">${[glyphs.member, glyphs.employer, glyphs.medicare][i]}</div>
              <span class="tag">${d.tag}</span>
              <h3>${d.t}</h3>
              <p>${d.p}</p>
              <a href="#" class="mono" style="color:var(--ink-2);text-decoration:none;margin-top:6px;border-bottom:1px solid var(--hair-2);padding-bottom:4px;width:fit-content">Learn more →</a>
            </div>
          `).join('')}
        </div>
      </section>

      <section class="arch" id="arch" data-screen-label="04 How it works">
        <div class="eyebrow">
          <span class="node"></span>
          <span class="mono">How it works</span>
          <span class="hatch"></span>
        </div>
        <div class="sect-head">
          <div class="kicker">§ 04 / Member journey</div>
          <h2>From quote to care — in four steps.</h2>
        </div>
        <div class="arch-diagram">
          <span class="corner tl"></span><span class="corner tr"></span>
          <span class="corner bl"></span><span class="corner br"></span>
          <div class="arch-row">
            ${ARCH.map((a, i) => `
              <div class="arch-node">
                <div class="n-label"><span class="idx">${a.idx}</span><span>${a.t}</span></div>
                <div class="n-glyph">${[archGlyphs.enroll, archGlyphs.access, archGlyphs.use, archGlyphs.support][i]}</div>
                <h4>${a.t}</h4>
                <p class="n-body">${a.body}</p>
                <div class="chips">${a.chips.map(c => `<span class="chip">${c}</span>`).join('')}</div>
              </div>
            `).join('')}
          </div>
          <div class="arch-flow">${archFlow()}</div>
        </div>
      </section>

      <section class="team" id="team" data-screen-label="05 Leadership">
        <div class="eyebrow">
          <span class="node"></span>
          <span class="mono">Leadership</span>
          <span class="hatch"></span>
        </div>
        <div class="sect-head">
          <div class="kicker">§ 05 / Who we are</div>
          <h2>Clinicians, operators, and member advocates.</h2>
        </div>
        <div class="team-intro">
          <p class="lead">We built Meridian for the members we've been ourselves — tired of navigating benefits alone, and ready for a health plan that treats people like people.</p>
          <p>We're hiring across clinical, operations, and technology. Offices in Minneapolis and Nashville, remote welcome.</p>
        </div>
        <div class="team-grid">
          ${TEAM.map((m, i) => `
            <div class="member">
              <div class="avatar"><span class="av-mono">M/${String(i+1).padStart(2,'0')}</span></div>
              <h4 class="name">${m.name}</h4>
              <div class="role">${m.role}</div>
              <p class="bio">${m.bio}</p>
              <div class="links">${m.links.map(l => `<a href="#">${l === 'x' ? '↗ x' : '↗ notes'}</a>`).join('')}</div>
            </div>
          `).join('')}
        </div>
      </section>

      <section class="final" data-screen-label="06 Final CTA">
        <h2>Better care,<br/><em>quietly</em> done.</h2>
        <p>Start a quote, find a doctor near you, or talk to a licensed advisor — whichever works for you.</p>
        <a href="#" class="cta small">
          <span>Find a plan</span>
          <span class="chev" style="right:22px">›</span>
        </a>
      </section>

      <footer data-screen-label="07 Footer">
        <div class="foot-grid">
          <div class="foot-brand">
            <h5>Meridian</h5>
            <p>A health plan designed around members, clinicians, and the quiet moments when care actually happens.</p>
          </div>
          <div class="foot-col">
            <h6>For Members</h6>
            <ul>
              <li><a href="#">Plans overview</a></li>
              <li><a href="#">Member portal</a></li>
              <li><a href="#">Find a doctor</a></li>
              <li><a href="#">Claims & EOB</a></li>
            </ul>
          </div>
          <div class="foot-col">
            <h6>For Employers</h6>
            <ul>
              <li><a href="#">Group plans</a></li>
              <li><a href="#">Broker resources</a></li>
              <li><a href="#">Enrollment</a></li>
              <li><a href="#">Contact sales</a></li>
            </ul>
          </div>
          <div class="foot-col">
            <h6>Company</h6>
            <ul>
              <li><a href="#">About</a></li>
              <li><a href="#">Newsroom</a></li>
              <li><a href="#">Careers</a></li>
              <li><a href="#">Compliance</a></li>
            </ul>
          </div>
        </div>
        <div class="fine">
          <span>© 2026 Meridian Health Group · Licensed in all 50 states</span>
          <span>Plan year 2026 <span class="mark-orange"></span></span>
        </div>
      </footer>
    `;

    $$('.acc-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.acc-item');
        const open = item.getAttribute('data-open') === 'true';
        $$('.acc-item').forEach(x => {
          x.setAttribute('data-open', 'false');
          x.querySelector('.acc-btn').setAttribute('aria-expanded','false');
        });
        if (!open){
          item.setAttribute('data-open','true');
          btn.setAttribute('aria-expanded','true');
        }
      });
    });
  }

  // ---- state + theme ---------------------------------------------------
  const defaults = JSON.parse(document.getElementById('tweak-defaults').textContent.replace(/\/\*EDITMODE-(BEGIN|END)\*\//g,''));
  let state = {...defaults};

  function applyTheme(t){
    document.documentElement.setAttribute('data-theme', t);
    $('#th-dark').classList.toggle('active', t==='dark');
    $('#th-light').classList.toggle('active', t==='light');
    $$('#tw-theme button').forEach(b => b.classList.toggle('on', b.dataset.v === t));
  }
  function applyAccent(c){ document.documentElement.style.setProperty('--ink-2', c); }
  function applyDiagram(d){
    $('#hero-diagram').innerHTML = heroDiagram(d);
    $$('#tw-diag button').forEach(b => b.classList.toggle('on', b.dataset.v === d));
  }
  function applyHeadline(i){
    const el = $('#headline'); if (el) el.innerHTML = HEADLINES[i].s;
    const sel = $('#tw-head'); if (sel) sel.value = String(i);
  }

  // initial render
  render(state);
  applyTheme(state.theme);
  applyAccent(state.accent);
  applyHeadline(state.headline);

  // nav theme toggle
  $('#th-dark').addEventListener('click', () => { state.theme='dark'; applyTheme('dark'); persist({theme:'dark'}); });
  $('#th-light').addEventListener('click', () => { state.theme='light'; applyTheme('light'); persist({theme:'light'}); });

  // ---- tweaks edit-mode host protocol ----------------------------------
  window.addEventListener('message', (e) => {
    const m = e.data;
    if (!m || typeof m !== 'object') return;
    if (m.type === '__activate_edit_mode') document.getElementById('tweaks').classList.add('on');
    if (m.type === '__deactivate_edit_mode') document.getElementById('tweaks').classList.remove('on');
  });
  try { window.parent.postMessage({type:'__edit_mode_available'}, '*'); } catch(e){}

  function persist(edits){
    try { window.parent.postMessage({type:'__edit_mode_set_keys', edits}, '*'); } catch(e){}
  }

  // tweaks wiring
  $$('#tw-theme button').forEach(b => b.addEventListener('click', () => {
    const v = b.dataset.v; state.theme=v; applyTheme(v); persist({theme:v});
  }));
  $('#tw-head').addEventListener('change', (e) => {
    const v = +e.target.value; state.headline=v; applyHeadline(v); persist({headline:v});
  });
  $('#tw-accent').addEventListener('input', (e) => {
    const v = e.target.value; state.accent=v; applyAccent(v); persist({accent:v});
  });
  $$('#tw-diag button').forEach(b => b.addEventListener('click', () => {
    const v = b.dataset.v; state.diagram=v; applyDiagram(v); persist({diagram:v});
  }));

  // set initial tweak input values
  $('#tw-accent').value = state.accent;
})();

/* Generated line art: industry patterns and service diagrams (original illustrations, theme-aware via currentColor) */
(function (G) {
  var S = 'fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"';
  function svg(vb, inner, cls) { return '<svg class="' + (cls || 'art') + '" viewBox="' + vb + '" role="img" aria-hidden="true" preserveAspectRatio="xMidYMid slice">' + inner + '</svg>'; }

  G.pattern = function (kind) {
    var o = '', i, j, x, y;
    switch (kind) {
      case 'rings': for (i = 1; i < 11; i++) o += '<circle cx="200" cy="250" r="' + (i * 22) + '" stroke-width="' + (i % 3 === 0 ? 2.2 : 1) + '"/>'; o += '<path d="M200 0V500M0 250H400" stroke-opacity=".4"/>'; break;
      case 'hex': for (y = 0; y < 9; y++) for (x = 0; x < 7; x++) { var cx = x * 60 + (y % 2) * 30, cy = y * 52; o += '<path d="M' + (cx + 30) + ' ' + cy + 'l26 15v30l-26 15-26-15V15z" transform="translate(-10 -10)" stroke-opacity="' + (((x * 7 + y * 3) % 5) / 8 + .25) + '"/>'; } break;
      case 'hex2': for (y = 0; y < 8; y++) for (x = 0; x < 6; x++) o += '<rect x="' + (20 + x * 62) + '" y="' + (20 + y * 62) + '" width="54" height="54" rx="6"/><path d="M' + (20 + x * 62 + 18) + ' ' + (20 + y * 62) + 'v54M' + (20 + x * 62 + 36) + ' ' + (20 + y * 62) + 'v54" stroke-opacity=".4"/>'; break;
      case 'dots': for (y = 0; y < 14; y++) for (x = 0; x < 11; x++) o += '<circle cx="' + (20 + x * 36) + '" cy="' + (20 + y * 36) + '" r="' + (1.5 + Math.abs(Math.sin(x * .7 + y * .5)) * 7).toFixed(1) + '" fill="currentColor" stroke="none" opacity=".8"/>'; break;
      case 'grid': for (i = 0; i <= 10; i++) o += '<path d="M' + (i * 40) + ' 0V500M0 ' + (i * 50) + 'H400" stroke-opacity=".5"/>'; for (i = 0; i < 12; i++) o += '<rect x="' + ((i * 3) % 10) * 40 + '" y="' + ((i * 7) % 10) * 50 + '" width="40" height="50" fill="currentColor" stroke="none" opacity=".25"/>'; break;
      case 'cross': for (y = 0; y < 8; y++) for (x = 0; x < 6; x++) o += '<path d="M' + (40 + x * 64) + ' ' + (30 + y * 64) + 'v28m-14-14h28" stroke-width="2"/>'; o += '<rect x="130" y="170" width="140" height="160" rx="4" stroke-opacity=".5"/><path d="M200 170v160" stroke-opacity=".5"/>'; break;
      case 'waves': for (i = 0; i < 14; i++) { o += '<path d="M0 ' + (30 + i * 34) + ' Q 50 ' + (6 + i * 34) + ' 100 ' + (30 + i * 34) + ' T 200 ' + (30 + i * 34) + ' T 300 ' + (30 + i * 34) + ' T 400 ' + (30 + i * 34) + '" stroke-opacity="' + (.35 + (i % 3) * .2) + '"/>'; } break;
      case 'waves2': for (i = 0; i < 26; i++) { o += '<circle cx="' + (30 + ((i * 97) % 340)) + '" cy="' + (480 - ((i * 53) % 470)) + '" r="' + (6 + (i * 13) % 22) + '" stroke-opacity=".7"/>'; } break;
      case 'bars': for (i = 0; i < 14; i++) o += '<rect x="' + (16 + i * 27) + '" y="' + (500 - 60 - ((i * 53) % 340)) + '" width="18" height="' + (60 + ((i * 53) % 340)) + '" fill="currentColor" stroke="none" opacity="' + (.2 + (i % 4) * .15) + '"/>'; break;
      case 'bars2': for (i = 0; i < 9; i++) o += '<rect x="' + (14 + i * 42) + '" y="' + (500 - 120 - ((i * 71) % 280)) + '" width="34" height="' + (120 + ((i * 71) % 280)) + '"/>' + '<path d="M' + (22 + i * 42) + ' ' + (500 - 100 - ((i * 71) % 280)) + 'h18m-18 24h18m-18 24h18" stroke-opacity=".5"/>'; break;
      case 'orbit': for (i = 0; i < 6; i++) o += '<ellipse cx="200" cy="250" rx="180" ry="60" transform="rotate(' + (i * 30) + ' 200 250)" stroke-opacity=".6"/>'; o += '<circle cx="200" cy="250" r="14" fill="currentColor" stroke="none"/>'; break;
      case 'circuit': for (i = 0; i < 10; i++) { var yy = 30 + i * 46; o += '<path d="M0 ' + yy + 'h' + (80 + (i * 37) % 120) + 'l30 30h' + (60 + (i * 17) % 80) + 'l24-24h200" stroke-opacity=".7"/><circle cx="' + (110 + (i * 37) % 120) + '" cy="' + (yy + 30) + '" r="5" fill="currentColor" stroke="none"/>'; } break;
      case 'wafer': o += '<circle cx="200" cy="250" r="185" stroke-width="2"/>'; for (y = 0; y < 12; y++) for (x = 0; x < 10; x++) { var px = 32 + x * 34, py = 80 + y * 30; if (Math.hypot(px + 17 - 200, py + 15 - 250) < 168) o += '<rect x="' + px + '" y="' + py + '" width="30" height="26" stroke-opacity=".55"/>'; } break;
      default: o = '<circle cx="200" cy="250" r="100"/>';
    }
    return svg('0 0 400 500', '<g ' + S + ' stroke-width="1.2">' + o + '</g>');
  };

  var A = 'stroke-width="1.6"';
  var ac = '<style>.k{stroke:var(--acc);}.kf{fill:var(--acc);stroke:none}</style>';
  function node(x, y, t, w) { w = w || 110; return '<rect x="' + (x - w / 2) + '" y="' + (y - 22) + '" width="' + w + '" height="44" rx="4"/><text x="' + x + '" y="' + (y + 5) + '" text-anchor="middle" font-size="14" fill="currentColor" stroke="none" font-family="inherit">' + t + '</text>'; }

  G.diagram = function (kind) {
    var o = '', i;
    switch (kind) {
      case 'flow':
        ['Design', 'Make', 'Install', 'Validate', 'Hand-over'].forEach(function (t, n) { var x = 70 + n * 115; o += node(x, 200, t, 100); if (n < 4) o += '<path class="k" d="M' + (x + 52) + ' 200h10m-4-4 4 4-4 4"/>'; });
        o += '<path d="M70 150v-40h460v40" stroke-dasharray="4 6"/><text x="300" y="98" text-anchor="middle" font-size="12" fill="currentColor" stroke="none" letter-spacing="2">ONE ACCOUNTABLE TEAM</text>';
        o += '<path d="M70 250v40h460v-40" stroke-dasharray="4 6"/><text x="300" y="316" text-anchor="middle" font-size="12" fill="currentColor" stroke="none" letter-spacing="2">HVAC · ELECTRICAL · BMS · PIPING · FLOORING</text>'; break;
      case 'air':
        o += '<rect x="100" y="80" width="400" height="240" rx="4"/><path d="M100 110h400" stroke-width="3"/><text x="110" y="100" font-size="11" fill="currentColor" stroke="none" letter-spacing="2">HEPA CEILING</text>';
        for (i = 0; i < 9; i++) o += '<path class="k" d="M' + (130 + i * 42) + ' 120v170m-4-8 4 8 4-8"><animate attributeName="stroke-dashoffset" from="0" to="-20" dur="2s" repeatCount="indefinite"/></path>';
        o += '<rect x="250" y="250" width="100" height="40" fill="currentColor" fill-opacity=".12"/><path d="M100 300h40M460 300h40" stroke-width="5"/><text x="300" y="342" text-anchor="middle" font-size="11" fill="currentColor" stroke="none" letter-spacing="2">LOW-LEVEL RETURN</text>'; break;
      case 'grid':
        o += node(80, 200, 'Supply', 100) + '<path d="M135 200h60"/><circle cx="215" cy="200" r="18"/><path d="M233 200h40"/><path d="M273 120v160" stroke-width="3"/>';
        [120, 160, 200, 240, 280].forEach(function (y, n) { o += '<path d="M273 ' + y + 'h60"/>' + node(400, y, ['HVAC', 'Lighting', 'Process', 'BMS', 'Utilities'][n], 100) + '<path class="k" d="M333 ' + y + 'h6"/>'; }); break;
      case 'net':
        o += node(300, 70, 'Supervisory BMS', 160);
        [90, 220, 380, 510].forEach(function (x, n) { o += '<path d="M300 92V130H' + x + 'V170"/>' + node(x, 200, ['AHU', 'Pressure', 'Temp / RH', 'Alarms'][n], 96) + '<path class="k" d="M' + x + ' 222v50"/><circle class="kf" cx="' + x + '" cy="280" r="6"/>'; });
        o += '<text x="300" y="330" text-anchor="middle" font-size="11" fill="currentColor" stroke="none" letter-spacing="2">LONWORKS / BACNET · 21 CFR PART 11</text>'; break;
      case 'pipe':
        o += '<path d="M60 120h200v80h140v80h140" stroke-width="10" stroke-opacity=".25"/><path d="M60 120h200v80h140v80h140" class="k" stroke-width="2" stroke-dasharray="6 8"><animate attributeName="stroke-dashoffset" from="0" to="-28" dur="1.6s" repeatCount="indefinite"/></path><path d="M120 100v40m-12 0h24M330 180v40m-12 0h24" /><circle cx="260" cy="200" r="9"/><circle cx="400" cy="280" r="9"/>'; break;
      case 'layers':
        ['Seamless top coat', 'Sealing layer', 'Bonding layer', 'Damping / reinforcing layer', 'Concrete sub-floor'].forEach(function (t, n) { o += '<path d="M120 ' + (110 + n * 40) + 'l180-40 180 40-180 40z" fill="currentColor" fill-opacity="' + (.06 + n * .05) + '"/><text x="498" y="' + (118 + n * 40) + '" font-size="11" fill="currentColor" stroke="none" text-anchor="start" transform="translate(-0 0)">' + '</text>'; });
        o += '<path class="k" d="M300 70v40"/>'; break;
      case 'check':
        ['Risk assessment', 'Commissioning', 'Qualification (IQ/OQ)', 'Particle counts', 'Classification'].forEach(function (t, n) { o += '<rect x="120" y="' + (90 + n * 46) + '" width="22" height="22" rx="3"/><path class="k" d="m125 ' + (101 + n * 46) + ' 5 5 8-10"/><text x="160" y="' + (107 + n * 46) + '" font-size="15" fill="currentColor" stroke="none">' + t + '</text>'; });
        o += '<path d="M400 300q30-120 60-120t60 120" class="k"/>'; break;
    }
    return '<svg class="diagram" viewBox="0 0 600 380" role="img" aria-hidden="true"><g ' + S + ' ' + A + '>' + o + '</g></svg>';
  };
})(window.GMP);

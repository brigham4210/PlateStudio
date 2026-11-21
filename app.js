(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); };

  /* code, name, nickname, top color, bottom color, character color, accent color */
  var STATES = [
    ["AL","Alabama","Sweet Home Alabama","#f6f8fc","#cddcf2","#1d3f8f","#b3202a"],
    ["AK","Alaska","The Last Frontier","#fff3c4","#f2cf6a","#17367f","#17367f"],
    ["AZ","Arizona","Grand Canyon State","#fbeedd","#e9a974","#7a1f12","#7a1f12"],
    ["AR","Arkansas","The Natural State","#f3f8f1","#b9d3ea","#12408a","#12408a"],
    ["CA","California","Golden State","#ffffff","#e4eaf4","#1b3a8c","#c4262e"],
    ["CO","Colorado","Centennial State","#ffffff","#cfe4f2","#1b5e3a","#1b5e3a"],
    ["CT","Connecticut","Constitution State","#ffffff","#cbd8ee","#12306e","#12306e"],
    ["DE","Delaware","The First State","#fff5cc","#f0d97c","#0d3b86","#0d3b86"],
    ["DC","District of Columbia","Nation's Capital","#ffffff","#dfe4ec","#12306e","#b22234"],
    ["FL","Florida","Sunshine State","#ffffff","#ffe6b8","#1b1b1b","#e0711a"],
    ["GA","Georgia","Peach State","#fffaf0","#f8d0a4","#222222","#d1493a"],
    ["HI","Hawaii","Aloha State","#fff1d9","#f5a96e","#7a1c1c","#7a1c1c"],
    ["ID","Idaho","Gem State","#ffffff","#cde1f3","#123a7a","#123a7a"],
    ["IL","Illinois","Land of Lincoln","#ffffff","#d8e1f1","#123a7a","#b22234"],
    ["IN","Indiana","Crossroads of America","#ffffff","#cdd8ee","#14397c","#14397c"],
    ["IA","Iowa","Hawkeye State","#ffffff","#d6e2f0","#0f3d7a","#0f3d7a"],
    ["KS","Kansas","Sunflower State","#fff4bf","#f1d15a","#1a2f5e","#1a2f5e"],
    ["KY","Kentucky","Bluegrass State","#f4f8ff","#b8cff2","#0f2f6b","#0f2f6b"],
    ["LA","Louisiana","Pelican State","#ffffff","#c8dbf4","#12306e","#c0392b"],
    ["ME","Maine","Vacationland","#ffffff","#d4e3f1","#14405f","#b0172a"],
    ["MD","Maryland","Old Line State","#ffffff","#e4e4e4","#111111","#b3202a"],
    ["MA","Massachusetts","The Bay State","#ffffff","#e1e8f3","#0d2d6b","#0d2d6b"],
    ["MI","Michigan","Great Lakes State","#ffffff","#bcd3ee","#0f3b7c","#0f3b7c"],
    ["MN","Minnesota","Land of 10,000 Lakes","#d9ecfb","#7fb7e0","#0b2f5e","#0b2f5e"],
    ["MS","Mississippi","Magnolia State","#ffffff","#e6e8ee","#1e2a5a","#b22234"],
    ["MO","Missouri","Show-Me State","#ffffff","#dae4f3","#123a7a","#b22234"],
    ["MT","Montana","Big Sky Country","#a9d3f2","#f2e4c3","#1b2f55","#1b2f55"],
    ["NE","Nebraska","Cornhusker State","#ffffff","#e3ebf5","#123a7a","#123a7a"],
    ["NV","Nevada","Silver State","#ffffff","#c6ccd6","#0f2f6b","#7a5a10"],
    ["NH","New Hampshire","Live Free or Die","#ffffff","#dde8de","#1f5a3a","#1f5a3a"],
    ["NJ","New Jersey","Garden State","#fff5c8","#f0dc84","#1b2a5c","#1b2a5c"],
    ["NM","New Mexico","Land of Enchantment","#fff0bd","#f1c258","#a8201a","#a8201a"],
    ["NY","New York","Empire State","#ffffff","#cde0f5","#14336f","#14336f"],
    ["NC","North Carolina","First in Flight","#ffffff","#cddff2","#0f3a6e","#b22234"],
    ["ND","North Dakota","Peace Garden State","#ffffff","#efe2c4","#1b3a6b","#1b3a6b"],
    ["OH","Ohio","Buckeye State","#ffffff","#d5dfee","#14336f","#b22234"],
    ["OK","Oklahoma","Sooner State","#ffffff","#f6d7ae","#1b3a6b","#c0392b"],
    ["OR","Oregon","Beaver State","#e3f1e6","#8fc3a0","#0d3b2a","#0d3b2a"],
    ["PA","Pennsylvania","Keystone State","#ffffff","#e0e7f2","#123a7a","#123a7a"],
    ["RI","Rhode Island","Ocean State","#ffffff","#cce3f4","#123a7a","#123a7a"],
    ["SC","South Carolina","Palmetto State","#ffffff","#cad8ef","#0f2f6b","#0f2f6b"],
    ["SD","South Dakota","Mount Rushmore State","#fbe9c9","#e8b982","#4a2b17","#4a2b17"],
    ["TN","Tennessee","Volunteer State","#ffffff","#cddbef","#0f2f6b","#b22234"],
    ["TX","Texas","The Lone Star State","#ffffff","#efe8d6","#12306e","#b22234"],
    ["UT","Utah","Beehive State","#fbe6d3","#e48f58","#5a1d12","#5a1d12"],
    ["VT","Vermont","Green Mountain State","#ffffff","#cde5d3","#1d5a3a","#1d5a3a"],
    ["VA","Virginia","Old Dominion","#ffffff","#cdd9ed","#0f2f6b","#0f2f6b"],
    ["WA","Washington","Evergreen State","#ffffff","#c9e0cf","#0f3b2a","#0f3b2a"],
    ["WV","West Virginia","Mountain State","#ffffff","#cde0f5","#123a7a","#123a7a"],
    ["WI","Wisconsin","America's Dairyland","#ffffff","#e6ecf5","#123a7a","#b22234"],
    ["WY","Wyoming","Equality State","#ffffff","#f1e4cf","#3a2414","#b22234"]
  ];
  var BYCODE = {};
  STATES.forEach(function (s) { BYCODE[s[0]] = s; });

  function svg(inner) { return '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' + inner + '</svg>'; }
  var UPLOAD_SVG = svg('<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 16V5M7.5 9.5 12 5l4.5 4.5M5 19h14"/></g>');

  var SCENES = {
    sunset: { label: 'Sunset', fg: '#FFFFFF', dk: 15, svg:
      "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 600 300' preserveAspectRatio='xMidYMid slice'><defs><linearGradient id='g' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#2a1b5c'/><stop offset='.55' stop-color='#d4456e'/><stop offset='1' stop-color='#ffb454'/></linearGradient></defs><rect width='600' height='300' fill='url(#g)'/><circle cx='300' cy='212' r='62' fill='#ffd98a'/><path d='M0 242 Q150 206 300 236 T600 226 V300 H0Z' fill='#2a1740'/></svg>" },
    mountains: { label: 'Peaks', fg: '#FFFFFF', dk: 20, svg:
      "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 600 300' preserveAspectRatio='xMidYMid slice'><defs><linearGradient id='g' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#1c3f73'/><stop offset='1' stop-color='#a9cdea'/></linearGradient></defs><rect width='600' height='300' fill='url(#g)'/><polygon fill='#5f86b0' points='0,300 0,200 90,120 150,170 240,80 330,180 420,110 520,190 600,150 600,300'/><polygon fill='#ffffff' opacity='.9' points='240,80 222,108 236,102 245,114 258,100'/><polygon fill='#ffffff' opacity='.9' points='420,110 404,134 417,128 426,138 438,126'/><polygon fill='#213a5c' points='0,300 0,250 120,190 230,245 360,180 470,240 600,200 600,300'/></svg>" },
    ocean: { label: 'Ocean', fg: '#FFFFFF', dk: 15, svg:
      "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 600 300' preserveAspectRatio='xMidYMid slice'><defs><linearGradient id='a' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#0f2d5c'/><stop offset='1' stop-color='#3f86b8'/></linearGradient><linearGradient id='b' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#1e6f9f'/><stop offset='1' stop-color='#07213f'/></linearGradient></defs><rect width='600' height='150' fill='url(#a)'/><rect y='150' width='600' height='150' fill='url(#b)'/><g fill='none' stroke='#ffffff' stroke-width='3' opacity='.3'><path d='M0 185 Q40 175 80 185 T160 185 T240 185 T320 185 T400 185 T480 185 T560 185 T640 185'/><path d='M0 225 Q50 213 100 225 T200 225 T300 225 T400 225 T500 225 T600 225'/><path d='M0 266 Q60 252 120 266 T240 266 T360 266 T480 266 T600 266'/></g></svg>" },
    prairie: { label: 'Prairie', fg: '#1D1306', dk: 0, svg:
      "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 600 300' preserveAspectRatio='xMidYMid slice'><defs><linearGradient id='a' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#7fc1ee'/><stop offset='1' stop-color='#f7e7b4'/></linearGradient><linearGradient id='b' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#d8b45a'/><stop offset='1' stop-color='#9a7424'/></linearGradient></defs><rect width='600' height='170' fill='url(#a)'/><rect y='170' width='600' height='130' fill='url(#b)'/><g stroke='#f1d27a' stroke-width='3' opacity='.55'><path d='M300 170 L-100 300 M300 170 L50 300 M300 170 L175 300 M300 170 L300 300 M300 170 L425 300 M300 170 L550 300 M300 170 L700 300'/></g></svg>" }
  };
  Object.keys(SCENES).forEach(function (k) {
    SCENES[k].url = 'data:image/svg+xml;utf8,' + encodeURIComponent(SCENES[k].svg);
  });

  var BG_SWATCHES = [['Warm white', '#F4F3EC'], ['Yellow', '#F2C230'], ['Blue', '#1F4FA8'], ['Red', '#B3202A'], ['Green', '#1F6B45'], ['Orange', '#E8761E'], ['Graphite', '#4A525A'], ['Black', '#15171A']];
  var TC_SWATCHES = [['White', '#FFFFFF'], ['Black', '#14181C'], ['Navy', '#12306E'], ['Red', '#B3202A'], ['Green', '#1F6B45'], ['Gold', '#E0A818']];

  var DEFAULT = {
    st: 'CO', text: 'ROADTRIP', slogan: null, logoPos: 'left', logoImg: null, logoName: '', logoSize: 100, textSize: 100,
    bgMode: 'state', color: '#F2C230', scene: 'sunset', bgImg: null, bgName: '', darken: 15,
    textAuto: true, textColor: '#14181C'
  };
  var S = Object.assign({}, DEFAULT);

  /* ---------- helpers ---------- */
  function lum(hex) {
    var n = parseInt(hex.slice(1), 16);
    var c = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map(function (v) {
      v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  }
  function contrastText(hex) {
    var L = lum(hex);
    return 1.05 / (L + 0.05) > (L + 0.05) / 0.059 ? '#FFFFFF' : '#14181C';
  }
  /* Up to 9 characters plus at most one blank; the blank is not counted. */
  function cleanText(v) {
    v = v.toUpperCase().replace(/[^A-Z0-9 \-]/g, '').replace(/^ +/, '');
    var i = v.indexOf(' ');
    if (i >= 0) v = v.slice(0, i + 1) + v.slice(i + 1).replace(/ /g, '');
    var out = '', n = 0;
    for (var k = 0; k < v.length; k++) {
      var ch = v.charAt(k);
      if (ch === ' ') { out += ch; continue; }
      if (n < 9) { out += ch; n++; }
    }
    return out;
  }
  function countChars(v) { return v.replace(/ /g, '').length; }
  function sloganText() { return S.slogan === null ? BYCODE[S.st][2] : S.slogan; }
  function hasLogo() { return !!S.logoImg; }
  function colors(s) {
    var st = BYCODE[s.st], bg, fg, ac, scrim = 0;
    if (s.bgMode === 'state') {
      bg = 'linear-gradient(180deg, ' + st[3] + ', ' + st[4] + ')'; fg = st[5]; ac = st[6];
    } else if (s.bgMode === 'color') {
      bg = 'linear-gradient(160deg, rgba(255,255,255,.16), rgba(0,0,0,.1)), ' + s.color;
      fg = ac = contrastText(s.color);
    } else {
      if (s.scene === 'upload') {
        bg = s.bgImg ? 'url("' + s.bgImg + '")' : 'linear-gradient(160deg, #5b6670, #2a3138)';
        fg = ac = '#FFFFFF';
      } else {
        bg = 'url("' + SCENES[s.scene].url + '")'; fg = ac = SCENES[s.scene].fg;
      }
      scrim = s.darken / 100;
    }
    var autoFg = fg;
    if (!s.textAuto) { fg = ac = s.textColor; }
    return { bg: bg, fg: fg, ac: ac, scrim: scrim, autoFg: autoFg };
  }

  /* ---------- fitting ---------- */
  var plate = $('#plate');
  function fitPlate(wrapEl, t, lg, has, logoPct, textPct) {
    var W = wrapEl.getBoundingClientRect().width;
    if (!W) return;
    t.style.fontSize = '30cqw';
    var k = t.getBoundingClientRect().width / W * 100 / 30;
    if (!k) return;
    var AV = 84, GAP = 2.6, lw = 15 * logoPct / 100;
    var avail = has ? Math.max(18, AV - lw - GAP) : AV;
    t.style.fontSize = Math.min(30, avail / k) * (textPct || 100) / 100 + 'cqw';
    if (has) { lg.style.width = lw + 'cqw'; lg.style.height = lw + 'cqw'; }
  }
  function sloganOf(s) { return s.slogan === null ? BYCODE[s.st][2] : s.slogan; }
  function fillPlate(pl, s) {
    var st = BYCODE[s.st], c = colors(s);
    pl.style.setProperty('--p-bg', c.bg);
    pl.style.setProperty('--p-fg', c.fg);
    pl.style.setProperty('--p-ac', c.ac);
    pl.style.setProperty('--p-scrim', c.scrim);

    var t = pl.querySelector('.plate-text'), lg = pl.querySelector('.plate-logo');
    var txt = s.text.trim(), empty = !txt;
    t.textContent = empty ? 'PLATE' : txt;
    t.classList.toggle('is-empty', empty);

    var name = st[1].toUpperCase(), ps = pl.querySelector('.plate-state');
    ps.textContent = name;
    ps.style.fontSize = Math.min(8.6, 70 / (name.length * 0.62)) + 'cqw';
    var slogan = sloganOf(s).trim(), sl = pl.querySelector('.plate-slogan');
    sl.hidden = !slogan;
    sl.textContent = slogan;
    sl.style.fontSize = Math.min(4.2, 72 / (Math.max(slogan.length, 1) * 0.64)) + 'cqw';

    var has = !!s.logoImg;
    lg.hidden = !has;
    var key = has ? s.logoImg.length + ':' + s.logoImg.slice(-24) : '';
    if (lg.dataset.key !== key) {
      lg.dataset.key = key;
      lg.innerHTML = has ? '<img alt="" src="' + s.logoImg + '">' : '';
    }
    fitPlate(pl.parentNode, t, lg, has, s.logoSize, s.textSize);
  }
  function renderPlate() {
    fillPlate(plate, S);
    var st = BYCODE[S.st], txt = S.text.trim(), empty = !txt, n = countChars(txt);
    plate.setAttribute('aria-label', st[1] + ' plate reading ' + (empty ? 'nothing yet' : txt));
    $('#count').textContent = n + ' of 9';
    $('#cap-right').textContent = n + ' of 9';
    $('#cap-left').textContent = st[1] + ' · 12 × 6 in';
    var help = $('#text-help'), bad = n < 2;
    help.classList.toggle('err', bad);
    help.textContent = bad ? 'Add at least 2 characters. A blank does not count.' : '2 to 9 characters (letters, numbers, hyphens). One blank is allowed and does not count.';
    $('#plate-text').setAttribute('aria-invalid', bad ? 'true' : 'false');
  }

  /* ---------- controls ---------- */
  function buildStateSelect() {
    var sel = $('#state');
    sel.innerHTML = STATES.map(function (s) { return '<option value="' + s[0] + '">' + s[1] + '</option>'; }).join('');
  }
  function addTile(box, id, label, inner) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'tile'; b.dataset.id = id;
    b.innerHTML = inner + '<span class="lbl">' + label + '</span>';
    box.appendChild(b);
  }
  function buildSceneTiles() {
    var box = $('#scene-tiles'); box.innerHTML = '';
    Object.keys(SCENES).forEach(function (k) {
      addTile(box, k, SCENES[k].label, '<span class="thumb" style="background-image:url(\'' + SCENES[k].url + '\')"></span>');
    });
    addTile(box, 'upload', 'Upload', '<span class="ico">' + UPLOAD_SVG + '</span>');
  }
  function buildSwatches() {
    var bs = $('#bg-swatches'); bs.innerHTML = '';
    BG_SWATCHES.forEach(function (p) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'sw'; b.style.setProperty('--c', p[1]);
      b.dataset.color = p[1]; b.setAttribute('aria-label', p[0]);
      bs.appendChild(b);
    });
    bs.insertAdjacentHTML('beforeend', '<label class="sw-custom"><input type="color" id="bg-color" aria-label="Custom background color"><span>Custom</span></label>');

    var ts = $('#tc-swatches'); ts.innerHTML = '<button type="button" class="chip" id="tc-auto">Auto</button>';
    TC_SWATCHES.forEach(function (p) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'sw'; b.style.setProperty('--c', p[1]);
      b.dataset.color = p[1]; b.setAttribute('aria-label', p[0]);
      ts.appendChild(b);
    });
    ts.insertAdjacentHTML('beforeend', '<label class="sw-custom"><input type="color" id="tc-color" aria-label="Custom character color"><span>Custom</span></label>');
  }

  function setUploadTile(box, img) {
    var b = box.querySelector('[data-id="upload"]');
    if (!b) return;
    b.innerHTML = img
      ? '<span class="ico"><img alt="" src="' + img + '"></span><span class="lbl">Yours</span>'
      : '<span class="ico">' + UPLOAD_SVG + '</span><span class="lbl">Upload</span>';
    if (box.id === 'scene-tiles' && img) {
      b.innerHTML = '<span class="thumb" style="background-image:url(\'' + img + '\')"></span><span class="lbl">Yours</span>';
    }
  }
  function pressTiles(box, id) {
    box.querySelectorAll('.tile').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.id === id ? 'true' : 'false'); });
  }
  function pressSwatches(box, hex, on) {
    box.querySelectorAll('.sw').forEach(function (b) {
      b.setAttribute('aria-pressed', on && b.dataset.color.toLowerCase() === hex.toLowerCase() ? 'true' : 'false');
    });
  }

  function syncControls() {
    var c = colors(S);
    if ($('#state').value !== S.st) $('#state').value = S.st;
    var ti = $('#plate-text'); if (ti.value !== S.text) ti.value = S.text;

    $('#logo-opts').hidden = !hasLogo();
    $('#logo-remove').hidden = !S.logoImg;
    $('#logo-file-name').textContent = S.logoImg ? S.logoName : 'No logo yet';
    $('#logo-upload').textContent = S.logoImg ? 'Replace logo' : 'Upload logo';
    $('#text-size').value = S.textSize;
    $('#text-size-out').textContent = S.textSize + '%';
    $('#logo-size').value = S.logoSize;
    $('#logo-size-out').textContent = S.logoSize + '%';
    var si = $('#slogan'), sv = sloganText();
    if (si.value !== sv) si.value = sv;
    $('#slogan-reset').hidden = S.slogan === null;

    document.querySelectorAll('input[name="bgmode"]').forEach(function (r) { r.checked = r.value === S.bgMode; });
    $('#bg-state-panel').hidden = S.bgMode !== 'state';
    $('#bg-color-panel').hidden = S.bgMode !== 'color';
    $('#bg-image-panel').hidden = S.bgMode !== 'image';
    pressSwatches($('#bg-swatches'), S.color, true);
    $('#bg-color').value = S.color;
    pressTiles($('#scene-tiles'), S.scene);
    setUploadTile($('#scene-tiles'), S.bgImg);
    $('#bg-file-row').hidden = !S.bgImg;
    $('#bg-file-name').textContent = S.bgName;
    $('#darken').value = S.darken;
    $('#darken-out').textContent = S.darken + '%';

    $('#tc-auto').setAttribute('aria-pressed', S.textAuto ? 'true' : 'false');
    pressSwatches($('#tc-swatches'), S.textColor, !S.textAuto);
    $('#tc-color').value = S.textAuto ? c.autoFg : S.textColor;
  }
  function update() { syncControls(); renderPlate(); refreshSaveUI(); }

  function note(el, msg) { el.textContent = msg; el.hidden = !msg; }
  var LIMIT = 200000; /* characters of data URL kept per image, under the 256 KiB document cap */
  function shrink(dataUrl, opts) {
    return new Promise(function (resolve, reject) {
      if (/^data:image\/svg/.test(dataUrl)) { if (dataUrl.length <= LIMIT) resolve(dataUrl); else reject(new Error('big')); return; }
      var img = new Image();
      img.onload = function () {
        var max = opts.max, q = 0.86;
        for (var i = 0; i < 8; i++) {
          var sc = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight, 1));
          var w = Math.max(1, Math.round(img.naturalWidth * sc)), h = Math.max(1, Math.round(img.naturalHeight * sc));
          var cv = document.createElement('canvas'); cv.width = w; cv.height = h;
          var cx = cv.getContext('2d');
          if (opts.type === 'jpeg') { cx.fillStyle = '#ffffff'; cx.fillRect(0, 0, w, h); }
          cx.drawImage(img, 0, 0, w, h);
          var out = opts.type === 'jpeg' ? cv.toDataURL('image/jpeg', q) : cv.toDataURL('image/png');
          if (out.length <= LIMIT) { resolve(out); return; }
          max = Math.round(max * 0.75); q = Math.max(0.5, q - 0.08);
        }
        reject(new Error('big'));
      };
      img.onerror = function () { reject(new Error('bad')); };
      img.src = dataUrl;
    });
  }
  function readImage(file, noteEl, kind, cb) {
    note(noteEl, '');
    if (!file) return;
    if (!/^image\//.test(file.type)) { note(noteEl, 'Choose an image file (PNG, JPG, SVG or WebP).'); return; }
    if (file.size > 12 * 1024 * 1024) { note(noteEl, 'That image is over 12 MB. Try a smaller one.'); return; }
    var r = new FileReader();
    r.onload = function () {
      shrink(r.result, kind === 'logo' ? { max: 480, type: 'png' } : { max: 1200, type: 'jpeg' }).then(
        function (d) { cb(d, file.name); },
        function () { note(noteEl, 'That image could not be used. Try a smaller or simpler one.'); }
      );
    };
    r.onerror = function () { note(noteEl, 'That file could not be read. Try another image.'); };
    r.readAsDataURL(file);
  }

  /* ---------- saved plates ---------- */
  var SAVE_KEYS = ['st', 'text', 'slogan', 'logoPos', 'logoSize', 'textSize', 'bgMode', 'color', 'scene', 'darken', 'textAuto', 'textColor', 'logoName', 'bgName'];
  var LS_KEY = 'vanity-plate-studio:plates';
  var currentId = null, lastSnap = '', plates = [], imgCache = {}, libReady = false, libErr = '', saving = false, minis = [];
  var armed = null, armedTimer = 0;

  function pickSettings() { var o = {}; SAVE_KEYS.forEach(function (k) { o[k] = S[k]; }); return o; }
  function imgSig(d) { return d ? d.length + ':' + d.slice(-16) : ''; }
  function snapshot() { return JSON.stringify([$('#plate-name').value.trim(), $('#plate-group').value.trim(), pickSettings(), imgSig(S.logoImg), imgSig(S.bgImg)]); }
  function isDirty() { return snapshot() !== lastSnap; }
  function newId() { return 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
  function cacheImg(id, kind, val) { if (val) imgCache[id + '-' + kind] = val; else delete imgCache[id + '-' + kind]; }
  function findPlate(id) { return plates.filter(function (p) { return p.id === id; })[0]; }
  function setSaveErr(msg) { var el = $('#save-err'); el.textContent = msg; el.hidden = !msg; }
  function setLibErr(msg) { var el = $('#lib-err'); el.textContent = msg; el.hidden = !msg; }
  function setSetErr(msg) { var el = $('#set-err'); el.textContent = msg; el.hidden = !msg; }
  /* Asks for a second tap before a risky action. `show` writes the message where the user is looking. */
  function confirmed(key, msg, show) {
    show = show || setSaveErr;
    if (armed === key) { armed = null; clearTimeout(armedTimer); show(''); return true; }
    armed = key; clearTimeout(armedTimer);
    armedTimer = setTimeout(function () { armed = null; show(''); }, 6000);
    show(msg);
    return false;
  }

  var Store = {
    mode: 'local', ref: null, unsub: null, ready: false,
    lsRead: function () { try { return JSON.parse(localStorage.getItem(LS_KEY) || '[]'); } catch (e) { return []; } },
    lsWrite: function (arr) { localStorage.setItem(LS_KEY, JSON.stringify(arr)); },
    init: async function () {
      var db = null, uid = null;
      try {
        if (window.claude && window.claude.use) {
          db = await window.claude.use('db');
          var user = await window.claude.use('user');
          uid = user ? await user.id() : null;
        }
      } catch (e) { db = null; }
      if (db && uid) {
        try { this.ref = db.doc('data/users/' + uid + '/profile'); this.mode = 'db'; } catch (e) { this.mode = 'local'; }
      }
      this.ready = true;
      this.subscribe();
    },
    subscribe: function () {
      if (this.unsub) { this.unsub(); this.unsub = null; }
      if (this.mode === 'db') {
        var timer = setTimeout(function () { libErr = "Saved plates can't be reached yet."; renderLib(); }, 10000);
        try {
          this.unsub = this.ref.collection('plates').orderBy('updated', 'desc').limit(200).onSnapshot(function (snap) {
            clearTimeout(timer); libErr = ''; libReady = true;
            plates = snap.docs.map(function (d) { return Object.assign({ id: d.id }, d.data()); });
            renderLib(); refreshSaveUI();
          }, function () {
            clearTimeout(timer); libErr = 'Saved plates could not be loaded.'; libReady = true; renderLib();
          });
        } catch (e) { clearTimeout(timer); this.mode = 'local'; this.ref = null; this.subscribe(); return; }
      } else {
        plates = this.lsRead().sort(function (a, b) { return (b.updated || 0) - (a.updated || 0); });
        libReady = true; libErr = ''; renderLib();
      }
      refreshSaveUI();
    },
    toLocal: function () { this.mode = 'local'; this.ref = null; this.subscribe(); },
    save: async function (id, item, logo, bg) {
      if (this.mode === 'db') {
        var prev = findPlate(id), imgs = this.ref.collection('images');
        if (logo) await imgs.doc(id + '-logo').set({ data: logo }); else if (prev && prev.hasLogo) await imgs.doc(id + '-logo').delete();
        if (bg) await imgs.doc(id + '-bg').set({ data: bg }); else if (prev && prev.hasBg) await imgs.doc(id + '-bg').delete();
        await this.ref.collection('plates').doc(id).set(item);
      } else {
        var arr = this.lsRead().filter(function (x) { return x.id !== id; });
        arr.push(Object.assign({}, item, { id: id, logoData: logo || null, bgData: bg || null }));
        this.lsWrite(arr);
        this.subscribe();
      }
    },
    remove: async function (p) {
      if (this.mode === 'db') {
        var imgs = this.ref.collection('images');
        if (p.hasLogo) await imgs.doc(p.id + '-logo').delete();
        if (p.hasBg) await imgs.doc(p.id + '-bg').delete();
        await this.ref.collection('plates').doc(p.id).delete();
      } else {
        this.lsWrite(this.lsRead().filter(function (x) { return x.id !== p.id; }));
        this.subscribe();
      }
    },
    setOrder: async function (p, order) {
      if (this.mode === 'db') {
        await this.ref.collection('plates').doc(p.id).update({ order: order });
      } else {
        this.lsWrite(this.lsRead().map(function (x) { return x.id === p.id ? Object.assign({}, x, { order: order }) : x; }));
      }
    },
    setGroup: async function (p, group) {
      if (this.mode === 'db') {
        await this.ref.collection('plates').doc(p.id).update({ group: group });
      } else {
        this.lsWrite(this.lsRead().map(function (x) { return x.id === p.id ? Object.assign({}, x, { group: group }) : x; }));
        this.subscribe();
      }
    },
    getImage: async function (p, kind) {
      if (this.mode === 'db') {
        var snap = await this.ref.collection('images').doc(p.id + '-' + kind).get();
        return snap.exists ? snap.data().data : null;
      }
      return (kind === 'logo' ? p.logoData : p.bgData) || null;
    }
  };

  function refreshSaveUI() {
    var st = $('#save-status');
    st.textContent = !Store.ready ? 'Checking…' : saving ? 'Saving…' : !currentId ? 'Not saved yet' : isDirty() ? 'Unsaved changes' : 'Saved';
    $('#save').disabled = !Store.ready || saving;
    $('#save').textContent = currentId ? 'Save changes' : 'Save plate';
    $('#save-new').hidden = !currentId;
    $('#delete-plate').hidden = !currentId;
    $('#save-new').disabled = saving;
    var where = !Store.ready ? '' : Store.mode === 'db'
      ? 'Plates save to your account and stay private to you.'
      : (window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform())
        ? 'Plates save on this device only.' : 'Plates save in this browser only.';
    $('#save-where').textContent = where;
    $('#set-where').textContent = where;
    $('#set-count').textContent = libReady ? plates.length + (plates.length === 1 ? ' plate' : ' plates') : '';
    $('#delete-all').disabled = !libReady || !plates.length;
  }

  function miniState(p) {
    var s = Object.assign({}, DEFAULT, p.settings);
    s.logoImg = imgCache[p.id + '-logo'] || null;
    s.bgImg = imgCache[p.id + '-bg'] || null;
    return s;
  }
  var MINI = '<span class="plate" aria-hidden="true"><span class="plate-scrim"></span><span class="plate-border"></span><i class="hole tl"></i><i class="hole tr"></i><i class="hole bl"></i><i class="hole br"></i><span class="plate-state"></span><span class="plate-row"><span class="plate-logo" hidden></span><span class="plate-text"></span></span><span class="plate-slogan"></span></span>';
  function fmtDate(ts) {
    try { return new Date(ts).toLocaleString(undefined, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }); } catch (e) { return ''; }
  }
  var collapsed = {}, suppressClick = false;
  function sizeOf(g) { var v = sizes['g:' + g]; return v >= 2 && v <= 9 ? v : sizeDefault; }
  function sizeLabel(v) { var c = 10 - v; return c === 1 ? 'Full width' : '1/' + c + ' width'; }
  function applySize(ul, g) {
    var cols = 10 - sizeOf(g);
    ul.style.setProperty('--cols', window.innerWidth < 600 ? Math.min(cols, 3) : cols);
    var wrap = ul.parentNode, out = wrap && wrap.querySelector('.lib-size-out');
    if (out) out.textContent = sizeLabel(sizeOf(g));
  }
  function sizeControl(g, label) {
    var s = document.createElement('span'); s.className = 'lib-size';
    var i = document.createElement('input');
    i.type = 'range'; i.className = 'lib-size-in'; i.min = '2'; i.max = '9'; i.step = '1';
    i.value = String(sizeOf(g)); i.dataset.g = g;
    i.setAttribute('aria-label', 'Plate width in ' + label);
    var o = document.createElement('output'); o.className = 'lib-size-out'; o.textContent = sizeLabel(sizeOf(g));
    s.appendChild(i); s.appendChild(o);
    return s;
  }
  function sortGroup(arr) {
    return arr.slice().sort(function (a, b) {
      var ao = typeof a.order === 'number' ? a.order : Infinity, bo = typeof b.order === 'number' ? b.order : Infinity;
      if (ao !== bo) return ao < bo ? -1 : 1;
      return (b.updated || 0) - (a.updated || 0);
    });
  }
  function nextOrder(group, exceptId) {
    var max = -1;
    plates.forEach(function (x) { if (x.id !== exceptId && groupOf(x) === group && typeof x.order === 'number' && x.order > max) max = x.order; });
    return max + 1;
  }
  async function moveInGroup(id, newIndex) {
    var p = findPlate(id); if (!p) return;
    var g = groupOf(p);
    var list = sortGroup(plates.filter(function (x) { return groupOf(x) === g; }));
    var from = list.indexOf(p);
    if (from < 0) return;
    newIndex = Math.max(0, Math.min(list.length - 1, newIndex));
    if (newIndex === from) return;
    list.splice(from, 1); list.splice(newIndex, 0, p);
    var changed = [];
    list.forEach(function (x, i) { if (x.order !== i) { x.order = i; changed.push(x); } });
    renderLib();
    try {
      for (var i = 0; i < changed.length; i++) await Store.setOrder(changed[i], changed[i].order);
      setLibErr('');
    } catch (e) {
      setLibErr('The new order could not be saved. Try again in a moment.');
    }
  }
  function groupOf(p) { return (p.group || '').trim(); }
  function byName(a, b) { return a.toLowerCase().localeCompare(b.toLowerCase()); }
  function refitMinis() { minis.forEach(function (m) { fillPlate(m.pl, miniState(m.p)); }); }

  function renderLib() {
    var box = $('#lib-groups'), search = $('#lib-search');
    var q = (search.value || '').trim().toLowerCase();
    search.hidden = plates.length < 4;
    $('#arrange-help').hidden = plates.length < 2;
    $('#lib-count').textContent = plates.length ? String(plates.length) : '';

    var seen = {};
    plates.forEach(function (p) { var g = groupOf(p); if (g) seen[g] = 1; });
    var groupNames = Object.keys(seen).sort(byName);
    var dl = $('#group-list');
    dl.innerHTML = '';
    groupNames.forEach(function (g) { var o = document.createElement('option'); o.value = g; dl.appendChild(o); });

    var shown = plates.filter(function (p) {
      if (!q) return true;
      var s = p.settings || {}, sn = BYCODE[s.st] ? BYCODE[s.st][1] : '';
      return ((p.name || '') + ' ' + groupOf(p) + ' ' + (s.text || '') + ' ' + sn).toLowerCase().indexOf(q) >= 0;
    });
    var buckets = {};
    shown.forEach(function (p) { var g = groupOf(p); (buckets[g] = buckets[g] || []).push(p); });
    var keys = Object.keys(buckets).sort(function (a, b) { return a === '' ? 1 : b === '' ? -1 : byName(a, b); });
    var plain = keys.length === 1 && keys[0] === '';

    box.innerHTML = '';
    minis = [];
    var empty = $('#lib-empty');
    empty.hidden = shown.length > 0;
    if (!shown.length) {
      empty.textContent = !libReady ? 'Loading saved plates…'
        : libErr ? libErr
        : plates.length ? 'No plates match that search.'
        : 'Nothing saved yet. Name a plate and save it, and it will be listed here.';
    }
    $('#lib-hint').hidden = !(plain && plates.length && !q);
    $('#lib-new-row').hidden = !(libReady && !libErr && !plates.length);

    keys.forEach(function (g) {
      var host = box;
      if (!plain) {
        var d = document.createElement('details');
        d.className = 'lib-group'; d.dataset.group = g; d.open = !collapsed[g];
        var sm = document.createElement('summary');
        var nm = document.createElement('span'); nm.className = 'lib-gname'; nm.textContent = g || 'Unsorted';
        var ct = document.createElement('span'); ct.className = 'count'; ct.textContent = String(buckets[g].length);
        sm.appendChild(nm); sm.appendChild(ct); sm.appendChild(sizeControl(g, g || 'Unsorted')); d.appendChild(sm); box.appendChild(d);
        host = d;
      }
      if (plain) { var row = document.createElement('div'); row.className = 'lib-size-row'; row.appendChild(sizeControl(g, 'saved plates')); host.appendChild(row); }
      var ul = document.createElement('ul'); ul.className = 'lib'; ul.dataset.g = g; host.appendChild(ul);
      applySize(ul, g);
      var gl = sortGroup(buckets[g]);
      gl.forEach(function (p, gi) {
        var li = document.createElement('li');
        li.className = 'lib-item' + (p.id === currentId ? ' is-current' : '');
        li.dataset.id = p.id;
        li.innerHTML = '<button type="button" class="lib-open"><span class="plate-wrap">' + MINI + '</span><span class="lib-meta"><span class="lib-name"></span><span class="lib-sub"></span><span class="lib-date"></span></span></button><div class="lib-arr"><button type="button" class="lib-left">\u2039</button><button type="button" class="lib-right">\u203A</button></div>';
        var s = Object.assign({}, DEFAULT, p.settings), sn = BYCODE[s.st] ? BYCODE[s.st][1] : '';
        var title = p.name || 'Untitled plate';
        li.querySelector('.lib-name').textContent = title;
        li.querySelector('.lib-sub').textContent = sn + ' · ' + (s.text || '').trim();
        li.querySelector('.lib-date').textContent = fmtDate(p.updated);
        li.querySelector('.lib-open').setAttribute('aria-label', 'Open ' + title);
        li.querySelector('.lib-open').title = title + ' \u00B7 ' + sn + ' \u00B7 ' + (s.text || '').trim();
        var lb = li.querySelector('.lib-left'), rb = li.querySelector('.lib-right');
        lb.setAttribute('aria-label', 'Move ' + title + ' earlier'); rb.setAttribute('aria-label', 'Move ' + title + ' later');
        lb.disabled = gi === 0; rb.disabled = gi === gl.length - 1;
        ul.appendChild(li);
        var entry = { pl: li.querySelector('.plate'), p: p };
        minis.push(entry);
        fillPlate(entry.pl, miniState(p));
        [['logo', 'hasLogo'], ['bg', 'hasBg']].forEach(function (k) {
          if (p[k[1]] && !imgCache[p.id + '-' + k[0]]) {
            Store.getImage(p, k[0]).then(function (data) {
              if (!data) return;
              imgCache[p.id + '-' + k[0]] = data;
              minis.forEach(function (m) { if (m.p.id === p.id) fillPlate(m.pl, miniState(m.p)); });
            }, function () {});
          }
        });
      });
    });
  }

  async function movePlate(p, group) {
    var wasDirty = isDirty();
    try { await Store.setGroup(p, group); }
    catch (e) { setLibErr('That plate could not be moved. Try again in a moment.'); renderLib(); return; }
    if (p.id === currentId) {
      $('#plate-group').value = group;
      if (!wasDirty) lastSnap = snapshot();
      refreshSaveUI();
    }
  }

  function refitAll() {
    fillPlate(plate, S);
    refitMinis();
  }

  async function doSave(asNew) {
    if (saving || !Store.ready) return;
    saving = true; setSaveErr(''); refreshSaveUI();
    var name = $('#plate-name').value.trim() || 'Untitled plate';
    var id = (asNew || !currentId) ? newId() : currentId;
    var prev = findPlate(id);
    var grp = $('#plate-group').value.trim().slice(0, 40);
    var order = prev && groupOf(prev) === grp && typeof prev.order === 'number' ? prev.order : nextOrder(grp, id);
    var item = {
      name: name, group: grp, order: order, updated: Date.now(), created: prev && prev.created ? prev.created : Date.now(),
      settings: pickSettings(), hasLogo: !!S.logoImg, hasBg: !!S.bgImg
    };
    try {
      try { await Store.save(id, item, S.logoImg, S.bgImg); }
      catch (e) {
        if (Store.mode === 'db' && e && e.code === 'invalid_argument') {
          Store.toLocal();
          await Store.save(id, item, S.logoImg, S.bgImg);
          setSaveErr('Your account cannot store plates on this page, so this plate was saved in this browser only.');
        } else { throw e; }
      }
      currentId = id;
      $('#plate-name').value = name;
      $('#plate-group').value = item.group;
      cacheImg(id, 'logo', S.logoImg); cacheImg(id, 'bg', S.bgImg);
      lastSnap = snapshot();
    } catch (e) {
      setSaveErr(e && e.code === 'quota_exceeded' ? 'Saved-plate storage is full. Delete a plate and try again.'
        : Store.mode === 'local' ? 'Browser storage is full or blocked, so this plate could not be saved.'
        : 'That plate could not be saved. Try again in a moment.');
    }
    saving = false; refreshSaveUI(); renderLib();
  }

  async function openPlate(p) {
    var s = Object.assign({}, DEFAULT, p.settings);
    s.logoImg = null; s.bgImg = null;
    try {
      if (p.hasLogo) s.logoImg = imgCache[p.id + '-logo'] || await Store.getImage(p, 'logo');
      if (p.hasBg) s.bgImg = imgCache[p.id + '-bg'] || await Store.getImage(p, 'bg');
    } catch (e) {}
    cacheImg(p.id, 'logo', s.logoImg); cacheImg(p.id, 'bg', s.bgImg);
    S = s; currentId = p.id;
    $('#plate-name').value = p.name || '';
    $('#plate-group').value = p.group || '';
    note($('#logo-note'), ''); note($('#bg-note'), ''); setSaveErr('');
    update();
    lastSnap = snapshot();
    refreshSaveUI(); renderLib();
  }
  function newPlate() {
    if (isDirty() && !confirmed('new', 'You have unsaved changes. Choose New plate again to start over.')) return;
    S = Object.assign({}, DEFAULT); currentId = null;
    $('#plate-name').value = '';
    $('#plate-group').value = '';
    note($('#logo-note'), ''); note($('#bg-note'), ''); setSaveErr('');
    update();
    lastSnap = snapshot();
    refreshSaveUI(); renderLib();
  }
  async function removePlate(p) {
    try {
      await Store.remove(p);
      delete imgCache[p.id + '-logo']; delete imgCache[p.id + '-bg'];
      if (p.id === currentId) { currentId = null; }
    } catch (e) { setSaveErr('That plate could not be deleted. Try again in a moment.'); }
    refreshSaveUI(); renderLib();
  }

  /* ---------- events ---------- */
  $('#state').addEventListener('change', function (e) { S.st = e.target.value; update(); });
  $('#plate-text').addEventListener('input', function (e) {
    var v = cleanText(e.target.value);
    if (v !== e.target.value) e.target.value = v;
    S.text = v; renderPlate();
  });

  $('#slogan').addEventListener('input', function (e) { S.slogan = e.target.value; update(); });
  $('#slogan-reset').addEventListener('click', function () { S.slogan = null; update(); });

  $('#logo-upload').addEventListener('click', function () { $('#logo-file').click(); });
  $('#logo-file').addEventListener('change', function (e) {
    var f = e.target.files && e.target.files[0];
    readImage(f, $('#logo-note'), 'logo', function (data, name) { S.logoImg = data; S.logoName = name; update(); });
    e.target.value = '';
  });
  $('#logo-remove').addEventListener('click', function () { S.logoImg = null; S.logoName = ''; update(); });
  $('#text-size').addEventListener('input', function (e) { S.textSize = +e.target.value; update(); });
  $('#logo-size').addEventListener('input', function (e) { S.logoSize = +e.target.value; update(); });

  document.querySelectorAll('input[name="bgmode"]').forEach(function (r) {
    r.addEventListener('change', function () { if (r.checked) { S.bgMode = r.value; update(); } });
  });
  $('#bg-swatches').addEventListener('click', function (e) {
    var b = e.target.closest('.sw'); if (!b) return;
    S.color = b.dataset.color; update();
  });
  $('#bg-swatches').addEventListener('input', function (e) {
    if (e.target.id === 'bg-color') { S.color = e.target.value; update(); }
  });
  $('#scene-tiles').addEventListener('click', function (e) {
    var b = e.target.closest('.tile'); if (!b) return;
    var id = b.dataset.id;
    if (id === 'upload') {
      if (S.bgImg) { S.scene = 'upload'; S.darken = 25; update(); } else { $('#bg-file').click(); }
      return;
    }
    S.scene = id; S.darken = SCENES[id].dk; note($('#bg-note'), ''); update();
  });
  $('#bg-file').addEventListener('change', function (e) {
    var f = e.target.files && e.target.files[0];
    readImage(f, $('#bg-note'), 'bg', function (data, name) { S.bgImg = data; S.bgName = name; S.scene = 'upload'; S.darken = 25; update(); });
    e.target.value = '';
  });
  $('#bg-replace').addEventListener('click', function () { $('#bg-file').click(); });
  $('#bg-remove').addEventListener('click', function () {
    S.bgImg = null; S.bgName = ''; if (S.scene === 'upload') { S.scene = 'sunset'; S.darken = SCENES.sunset.dk; } update();
  });
  $('#darken').addEventListener('input', function (e) { S.darken = +e.target.value; update(); });

  $('#tc-swatches').addEventListener('click', function (e) {
    if (e.target.closest('#tc-auto')) { S.textAuto = true; update(); return; }
    var b = e.target.closest('.sw'); if (!b) return;
    S.textColor = b.dataset.color; S.textAuto = false; update();
  });
  $('#tc-swatches').addEventListener('input', function (e) {
    if (e.target.id === 'tc-color') { S.textColor = e.target.value; S.textAuto = false; update(); }
  });

  $('#reset').addEventListener('click', function () {
    S = Object.assign({}, DEFAULT);
    note($('#logo-note'), ''); note($('#bg-note'), '');
    update();
  });
  $('#panel').addEventListener('submit', function (e) { e.preventDefault(); });

  $('#save').addEventListener('click', function () { doSave(false); });
  $('#save-new').addEventListener('click', function () { doSave(true); });
  $('#new-plate').addEventListener('click', newPlate);
  $('#delete-plate').addEventListener('click', function () {
    var p = currentId && findPlate(currentId); if (!p) return;
    if (!confirmed('del', 'Delete \u201C' + (p.name || 'Untitled plate') + '\u201D? Choose Delete plate again to confirm.')) return;
    removePlate(p);
  });
  $('#plate-name').addEventListener('input', refreshSaveUI);
  $('#plate-group').addEventListener('input', refreshSaveUI);
  $('#plate-name').addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); doSave(false); } });
  $('#lib-search').addEventListener('input', renderLib);
  /* Pointer-based dragging: works with mouse, pen and touch. */
  var libBox = $('#lib-groups'), drag = null;
  function dropTarget(e) {
    drag.li.style.visibility = 'hidden';
    var el = document.elementFromPoint(e.clientX, e.clientY);
    drag.li.style.visibility = '';
    var li = el && el.closest ? el.closest('.lib-item') : null;
    if (!li || li.dataset.id === drag.id) return null;
    var a = findPlate(drag.id), b = findPlate(li.dataset.id);
    if (!a || !b || groupOf(a) !== groupOf(b)) return null;
    return li;
  }
  function endDrag() {
    if (!drag) return;
    if (drag.ghost && drag.ghost.parentNode) drag.ghost.parentNode.removeChild(drag.ghost);
    libBox.querySelectorAll('.dragging, .drag-over').forEach(function (n) { n.classList.remove('dragging', 'drag-over'); });
    document.body.style.cursor = '';
    drag = null;
  }
  libBox.addEventListener('pointerdown', function (e) {
    if (e.pointerType === 'touch' || (e.pointerType === 'mouse' && e.button !== 0)) return;
    var li = e.target.closest('.lib-item');
    if (!li || e.target.closest('.lib-arr')) return;
    drag = { id: li.dataset.id, li: li, x: e.clientX, y: e.clientY, on: false, ghost: null, over: null };
  });
  document.addEventListener('pointermove', function (e) {
    if (!drag) return;
    if (!drag.on) {
      if (Math.abs(e.clientX - drag.x) + Math.abs(e.clientY - drag.y) < 8) return;
      drag.on = true;
      var r = drag.li.getBoundingClientRect();
      var g = document.createElement('ul'); g.className = 'lib drag-ghost';
      var c = drag.li.cloneNode(true); c.classList.remove('dragging', 'drag-over');
      g.appendChild(c); g.style.width = r.width + 'px';
      document.body.appendChild(g); drag.ghost = g;
      drag.li.classList.add('dragging');
      document.body.style.cursor = 'grabbing';
      var host = g.querySelector('.plate'); if (host) { var m = minis.filter(function (x) { return x.p.id === drag.id; })[0]; if (m) fillPlate(host, miniState(m.p)); }
    }
    e.preventDefault();
    drag.ghost.style.left = (e.clientX - drag.ghost.offsetWidth / 2) + 'px';
    drag.ghost.style.top = (e.clientY - drag.ghost.offsetHeight / 2) + 'px';
    var tli = dropTarget(e);
    if (tli !== drag.over) {
      if (drag.over) drag.over.classList.remove('drag-over');
      if (tli) tli.classList.add('drag-over');
      drag.over = tli;
    }
  }, { passive: false });
  document.addEventListener('pointerup', function (e) {
    if (!drag) return;
    if (drag.on) {
      suppressClick = true; setTimeout(function () { suppressClick = false; }, 80);
      var tli = dropTarget(e), id = drag.id;
      endDrag();
      if (tli) {
        var a = findPlate(id), b = findPlate(tli.dataset.id);
        if (a && b) {
          var gl = sortGroup(plates.filter(function (x) { return groupOf(x) === groupOf(a); }));
          moveInGroup(id, gl.indexOf(b));
        }
      }
    } else { drag = null; }
  });
  document.addEventListener('pointercancel', endDrag);
  $('#lib-groups').addEventListener('toggle', function (e) {
    var d = e.target;
    if (d && d.classList && d.classList.contains('lib-group')) { collapsed[d.dataset.group] = !d.open; if (d.open) refitMinis(); }
  }, true);
  $('#lib-groups').addEventListener('click', function (e) {
    var li = e.target.closest('.lib-item'); if (!li) return;
    var p = findPlate(li.dataset.id); if (!p) return;
    var lft = e.target.closest('.lib-left'), rgt = e.target.closest('.lib-right');
    if (lft || rgt) {
      var gl = sortGroup(plates.filter(function (x) { return groupOf(x) === groupOf(p); }));
      moveInGroup(p.id, gl.indexOf(p) + (lft ? -1 : 1));
      return;
    }
    if (suppressClick) return;
    if (e.target.closest('.lib-open')) {
      if (p.id !== currentId && isDirty() && !confirmed('open:' + p.id, 'The plate in the Studio has unsaved changes. Choose this plate again to open it anyway.', setLibErr)) return;
      setLibErr('');
      if (p.id === currentId) { go('studio'); return; }
      openPlate(p).then(function () { go('studio'); });
    }
  });

  /* Saved plate width per section: slider value 2..9 maps to 8..1 plates per row. Remembered in this browser. */
  var LS_SIZES = 'vanity-plate-studio:sizes', LS_COLS = 'vanity-plate-studio:cols';
  var sizes = {}, sizeDefault = 6;
  try {
    var sv = parseInt(localStorage.getItem(LS_COLS), 10); if (sv >= 2 && sv <= 9) sizeDefault = sv;
    var raw = JSON.parse(localStorage.getItem(LS_SIZES) || '{}'); if (raw && typeof raw === 'object') sizes = raw;
  } catch (e) {}
  function applyAllSizes() {
    $('#lib-groups').querySelectorAll('.lib').forEach(function (ul) { applySize(ul, ul.dataset.g || ''); });
    refitMinis();
  }
  window.addEventListener('resize', applyAllSizes);
  $('#lib-groups').addEventListener('input', function (e) {
    var inp = e.target.closest && e.target.closest('.lib-size-in'); if (!inp) return;
    var g = inp.dataset.g || '';
    sizes['g:' + g] = +inp.value;
    try { localStorage.setItem(LS_SIZES, JSON.stringify(sizes)); } catch (x) {}
    var ul = inp.closest('.lib-group, #lib-groups').querySelector('.lib');
    applySize(ul, g);
    refitMinis();
  });

  window.addEventListener('resize', refitAll);
  if (document.fonts) {
    if (document.fonts.ready) document.fonts.ready.then(refitAll);
    if (document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', refitAll);
  }

  /* ---------- save plate as an image (PNG, 2400 x 1200) ---------- */
  function loadImage(src) {
    return new Promise(function (res, rej) { var i = new Image(); i.onload = function () { res(i); }; i.onerror = rej; i.src = src; });
  }
  function rrect(c, x, y, w, h, r) {
    c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
  }
  function cssLinear(c, W, H, deg, stops) {
    var a = deg * Math.PI / 180, dx = Math.sin(a), dy = -Math.cos(a);
    var L = Math.abs(W * dx) + Math.abs(H * dy), cx = W / 2, cy = H / 2;
    var g = c.createLinearGradient(cx - dx * L / 2, cy - dy * L / 2, cx + dx * L / 2, cy + dy * L / 2);
    stops.forEach(function (s) { g.addColorStop(s[0], s[1]); });
    return g;
  }
  function spaced(c, str, cx, cy, ls, color, shadows) {
    var chars = Array.from(str), ws = chars.map(function (ch) { return c.measureText(ch).width; });
    var total = ws.reduce(function (a, b) { return a + b; }, 0) + ls * Math.max(0, chars.length - 1);
    c.textAlign = 'left'; c.textBaseline = 'middle';
    shadows.concat([[0, color]]).forEach(function (sh) {
      c.fillStyle = sh[1];
      var x = cx - total / 2;
      chars.forEach(function (ch, i) { c.fillText(ch, x, cy + sh[0]); x += ws[i] + ls; });
    });
  }
  async function renderPlateImage(fmt) {
    var s = S, st = BYCODE[s.st], col = colors(s);
    var W = 2400, H = 1200, u = W / 100;
    try {
      if (document.fonts && document.fonts.load) {
        await Promise.all([document.fonts.load('800 100px "Big Shoulders Display"'), document.fonts.load('700 100px "Barlow Condensed"'), document.fonts.load('600 100px "Barlow Condensed"')]);
      }
    } catch (e) {}
    var cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    var c = cv.getContext('2d');
    if (fmt === 'jpg') { c.fillStyle = '#ffffff'; c.fillRect(0, 0, W, H); }
    c.save(); rrect(c, 0, 0, W, H, 4 * u); c.clip();

    if (s.bgMode === 'state') {
      var g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, st[3]); g.addColorStop(1, st[4]);
      c.fillStyle = g; c.fillRect(0, 0, W, H);
    } else if (s.bgMode === 'color') {
      c.fillStyle = s.color; c.fillRect(0, 0, W, H);
      c.fillStyle = cssLinear(c, W, H, 160, [[0, 'rgba(255,255,255,.16)'], [1, 'rgba(0,0,0,.1)']]); c.fillRect(0, 0, W, H);
    } else {
      var src = s.scene === 'upload' ? s.bgImg : SCENES[s.scene].url, im = null;
      try { if (src) im = await loadImage(src); } catch (e) {}
      if (im) {
        var sc = Math.max(W / im.naturalWidth, H / im.naturalHeight), iw = im.naturalWidth * sc, ih = im.naturalHeight * sc;
        c.drawImage(im, (W - iw) / 2, (H - ih) / 2, iw, ih);
      } else { c.fillStyle = '#3a424a'; c.fillRect(0, 0, W, H); }
      c.fillStyle = 'rgba(0,0,0,' + col.scrim + ')'; c.fillRect(0, 0, W, H);
    }
    c.fillStyle = cssLinear(c, W, H, 112, [[0, 'rgba(255,255,255,.26)'], [.38, 'rgba(255,255,255,0)'], [1, 'rgba(255,255,255,0)']]); c.fillRect(0, 0, W, H);
    var gb = c.createLinearGradient(0, H, 0, 0); gb.addColorStop(0, 'rgba(0,0,0,.12)'); gb.addColorStop(.32, 'rgba(0,0,0,0)'); gb.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = gb; c.fillRect(0, 0, W, H);

    c.strokeStyle = col.ac; c.lineWidth = .7 * u;
    rrect(c, 2.4 * u + .35 * u, 2.4 * u + .35 * u, W - 4.8 * u - .7 * u, H - 4.8 * u - .7 * u, 2.6 * u); c.stroke();
    c.strokeStyle = 'rgba(255,255,255,.22)'; c.lineWidth = .2 * u;
    rrect(c, 3.1 * u + .1 * u, 3.1 * u + .1 * u, W - 6.2 * u - .2 * u, H - 6.2 * u - .2 * u, 2 * u); c.stroke();

    [[5.8 * u, 5.8 * u], [W - 5.8 * u, 5.8 * u], [5.8 * u, H - 5.8 * u], [W - 5.8 * u, H - 5.8 * u]].forEach(function (h) {
      var r = 1.2 * u, gx = h[0] - r + .35 * 2 * r, gy = h[1] - r + .3 * 2 * r;
      var hg = c.createRadialGradient(gx, gy, 0, gx, gy, 2.29 * u);
      hg.addColorStop(0, '#a3aab1'); hg.addColorStop(.7, '#3a4046'); hg.addColorStop(1, '#3a4046');
      c.fillStyle = hg; c.beginPath(); c.arc(h[0], h[1], r, 0, Math.PI * 2); c.fill();
      c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = .15 * u; c.beginPath(); c.arc(h[0], h[1] + .08 * u, r, .1 * Math.PI, .9 * Math.PI); c.stroke();
    });

    var name = st[1].toUpperCase(), sfs = Math.min(8.6, 70 / (name.length * .62)) * u;
    c.font = '700 ' + sfs + 'px "Barlow Condensed", "Arial Narrow", sans-serif';
    spaced(c, name, W / 2, 5.2 * u + sfs / 2, .1 * sfs, col.ac, [[.2 * u, 'rgba(255,255,255,.25)'], [-.12 * u, 'rgba(0,0,0,.25)']].reverse().map(function (x) { return x; }));

    var slogan = sloganOf(s).trim();
    if (slogan) {
      var lfs = Math.min(4.2, 72 / (slogan.length * .64)) * u;
      c.font = '600 ' + lfs + 'px "Barlow Condensed", "Arial Narrow", sans-serif';
      spaced(c, slogan.toUpperCase(), W / 2, H - 5.6 * u - lfs / 2, .16 * lfs, col.ac, [[.18 * u, 'rgba(255,255,255,.22)']]);
    }

    var cy = 27 * u, x0 = 8 * u, hasL = !!s.logoImg;
    if (hasL) {
      var lw = 15 * (s.logoSize || 100) / 100 * u, li = null;
      try { li = await loadImage(s.logoImg); } catch (e) {}
      if (li) {
        var k = Math.min(lw / li.naturalWidth, lw / li.naturalHeight), w = li.naturalWidth * k, h = li.naturalHeight * k;
        c.save(); c.shadowColor = 'rgba(255,255,255,.25)'; c.shadowOffsetY = .25 * u; c.shadowBlur = 0;
        c.drawImage(li, x0 + (lw - w) / 2, cy - h / 2, w, h); c.restore();
      }
      x0 = 8 * u + lw + 2.6 * u;
    }
    var regionC = (x0 + (W - 8 * u)) / 2;
    var txt = s.text.trim(), empty = !txt;
    var tfs = (parseFloat($('#p-text').style.fontSize) || 20) * u;
    c.save(); if (empty) c.globalAlpha = .35;
    c.font = '800 ' + tfs + 'px "Big Shoulders Display", "Barlow Condensed", "Arial Narrow", Impact, sans-serif';
    spaced(c, empty ? 'PLATE' : txt, regionC, cy, .035 * tfs, col.fg, [[.28 * u, 'rgba(255,255,255,.28)'], [-.18 * u, 'rgba(0,0,0,.28)']]);
    c.restore();
    c.restore();
    return new Promise(function (res, rej) { cv.toBlob(function (b) { b ? res(b) : rej(new Error('encode')); }, fmt === 'jpg' ? 'image/jpeg' : 'image/png', .95); });
  }
  function imageFormat() { var r = document.querySelector('input[name="imgfmt"]:checked'); return r && r.value === 'jpg' ? 'jpg' : 'png'; }
  function imageFileName(fmt) {
    var base = ($('#plate-name').value.trim() || S.text.trim() || 'plate').replace(/[^A-Za-z0-9 _\-]+/g, '').replace(/\s+/g, '-').slice(0, 60) || 'plate';
    return base + '.' + fmt;
  }
  var imgBusy = false, imgUrl = null;
  function imgStatus(msg) { $('#img-status').textContent = msg; }
  $('#save-image').addEventListener('click', async function () {
    if (imgBusy) return;
    imgBusy = true; $('#save-image').disabled = true; imgStatus('Making image…');
    $('#img-fallback').hidden = true;
    try {
      var fmt = imageFormat();
      var blob = await renderPlateImage(fmt);
      var dl = null;
      try { dl = window.claude && window.claude.use ? await window.claude.use('downloads') : null; } catch (e) { dl = null; }
      var shown = false;
      function showImage() {
        if (imgUrl) URL.revokeObjectURL(imgUrl);
        imgUrl = URL.createObjectURL(blob);
        $('#img-out').src = imgUrl; $('#img-fallback').hidden = false; shown = true;
      }
      var cap = window.Capacitor;
      if (cap && cap.isNativePlatform && cap.isNativePlatform()) {
        // Android app: write the image to the cache, then open the share sheet
        // so it can be saved to Photos/Files or sent to another app.
        var b64 = await new Promise(function (res, rej) {
          var fr = new FileReader();
          fr.onload = function () { res(String(fr.result).split(',')[1]); };
          fr.onerror = rej; fr.readAsDataURL(blob);
        });
        var FS = cap.Plugins.Filesystem, Share = cap.Plugins.Share;
        var w = await FS.writeFile({ path: imageFileName(fmt), data: b64, directory: 'CACHE' });
        try { await Share.share({ title: imageFileName(fmt), files: [w.uri] }); imgStatus(''); }
        catch (e) { if (/cancel/i.test(String(e && e.message))) imgStatus('Not saved'); else { showImage(); imgStatus(''); } }
      } else if (dl) {
        try { await dl.save({ filename: imageFileName(fmt), data: blob }); imgStatus('Image saved'); }
        catch (e) {
          if (e && e.code === 'declined') imgStatus('Not saved');
          else { showImage(); imgStatus(''); }
        }
      } else {
        var a = document.createElement('a');
        a.href = URL.createObjectURL(blob); a.download = imageFileName(fmt);
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
        imgStatus('Image saved');
      }
    } catch (e) {
      imgStatus('The image could not be made. Try again.');
    }
    imgBusy = false; $('#save-image').disabled = false;
  });

  /* ---------- settings ---------- */
  /* Kept in step with android/app/build.gradle; `npm run build` rewrites these from it. */
  var APP_VERSION = '1.0.2', APP_BUILD = '3';
  var LS_PREFS = 'vanity-plate-studio:prefs';
  var prefs = { theme: 'system', st: 'CO', fmt: 'png' };
  try {
    var rp = JSON.parse(localStorage.getItem(LS_PREFS) || '{}');
    if (rp && typeof rp === 'object') {
      if (/^(system|light|dark)$/.test(rp.theme)) prefs.theme = rp.theme;
      if (BYCODE[rp.st]) prefs.st = rp.st;
      if (rp.fmt === 'png' || rp.fmt === 'jpg') prefs.fmt = rp.fmt;
    }
  } catch (e) {}
  function savePrefs() { try { localStorage.setItem(LS_PREFS, JSON.stringify(prefs)); } catch (e) {} }

  var darkMq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  function applyTheme() {
    var root = document.documentElement;
    if (prefs.theme === 'system') root.removeAttribute('data-theme'); else root.setAttribute('data-theme', prefs.theme);
    var dark = prefs.theme === 'dark' || (prefs.theme === 'system' && darkMq && darkMq.matches);
    var cap = window.Capacitor, SB = cap && cap.Plugins && cap.Plugins.StatusBar;
    if (SB && cap.isNativePlatform && cap.isNativePlatform()) {
      /* DARK = light icons for a dark background. */
      var quiet = function (pr) { if (pr && pr.catch) pr.catch(function () {}); };
      try { quiet(SB.setStyle({ style: dark ? 'DARK' : 'LIGHT' })); } catch (e) {}
      try { quiet(SB.setBackgroundColor({ color: dark ? '#0E1114' : '#E8EBEE' })); } catch (e) {}
    }
  }
  if (darkMq && darkMq.addEventListener) darkMq.addEventListener('change', applyTheme);

  function syncSettings() {
    document.querySelectorAll('input[name="theme"]').forEach(function (r) { r.checked = r.value === prefs.theme; });
    document.querySelectorAll('input[name="deffmt"]').forEach(function (r) { r.checked = r.value === prefs.fmt; });
    $('#default-state').value = prefs.st;
  }
  document.querySelectorAll('input[name="theme"]').forEach(function (r) {
    r.addEventListener('change', function () { if (r.checked) { prefs.theme = r.value; savePrefs(); applyTheme(); } });
  });
  document.querySelectorAll('input[name="deffmt"]').forEach(function (r) {
    r.addEventListener('change', function () {
      if (!r.checked) return;
      prefs.fmt = r.value; savePrefs();
      document.querySelectorAll('input[name="imgfmt"]').forEach(function (x) { x.checked = x.value === prefs.fmt; });
    });
  });
  $('#default-state').addEventListener('change', function (e) { prefs.st = e.target.value; DEFAULT.st = prefs.st; savePrefs(); });

  $('#delete-all').addEventListener('click', async function () {
    if (!plates.length) return;
    var n = plates.length;
    if (!confirmed('delall', (n === 1 ? 'This deletes your saved plate' : 'This deletes all ' + n + ' saved plates') + ' and cannot be undone. Choose Delete all saved plates again to confirm.', setSetErr)) return;
    var btn = $('#delete-all'); btn.disabled = true;
    var list = plates.slice(), failed = 0;
    for (var i = 0; i < list.length; i++) {
      try {
        await Store.remove(list[i]);
        delete imgCache[list[i].id + '-logo']; delete imgCache[list[i].id + '-bg'];
        if (list[i].id === currentId) currentId = null;
      } catch (e) { failed++; }
    }
    setSetErr(failed ? failed + (failed === 1 ? ' plate' : ' plates') + ' could not be deleted. Try again in a moment.' : '');
    refreshSaveUI(); renderLib();
  });

  /* ---------- views and bottom navigation ---------- */
  var VIEWS = ['studio', 'saved', 'settings'], view = 'studio', scrollPos = {};
  function go(v) {
    if (VIEWS.indexOf(v) < 0) v = 'studio';
    if (v !== view) scrollPos[view] = window.scrollY;
    var changed = v !== view;
    view = v;
    VIEWS.forEach(function (k) { $('#view-' + k).hidden = k !== v; });
    document.querySelectorAll('.tab').forEach(function (t) {
      if (t.dataset.go === v) t.setAttribute('aria-current', 'page'); else t.removeAttribute('aria-current');
    });
    if (v === 'studio') fillPlate(plate, S);
    if (v === 'saved') { renderLib(); }
    if (v === 'settings') { syncSettings(); refreshSaveUI(); }
    if (changed) window.scrollTo(0, v === 'studio' && scrollPos.studio ? scrollPos.studio : 0);
    try { if (history.replaceState) history.replaceState(null, '', v === 'studio' ? location.pathname + location.search : '#' + v); } catch (e) {}
  }
  document.querySelectorAll('.tab').forEach(function (t) {
    t.addEventListener('click', function () {
      if (t.dataset.go === view) { window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
      go(t.dataset.go);
    });
  });
  $('#lib-new').addEventListener('click', function () { go('studio'); $('#plate-text').focus(); });

  /* On phones, hide the bar while typing so it does not ride up on the keyboard. */
  var coarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
  document.addEventListener('focusin', function (e) {
    if (coarse && e.target.matches && e.target.matches('input[type="text"], input[type="search"], input:not([type]), textarea')) document.body.classList.add('typing');
  });
  document.addEventListener('focusout', function () { document.body.classList.remove('typing'); });

  $('#app-version').textContent = APP_VERSION + ' (build ' + APP_BUILD + ')';
  DEFAULT.st = prefs.st;
  S = Object.assign({}, DEFAULT);
  document.querySelectorAll('input[name="imgfmt"]').forEach(function (x) { x.checked = x.value === prefs.fmt; });
  applyTheme();

  buildStateSelect();
  $('#default-state').innerHTML = $('#state').innerHTML;
  syncSettings();
  buildSceneTiles();
  buildSwatches();
  update();
  lastSnap = snapshot();
  refreshSaveUI();
  renderLib();
  go((location.hash || '').slice(1));
  Store.init().then(function () { refreshSaveUI(); });
})();

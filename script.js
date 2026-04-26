/* ANIMEX — script.js (modified: image cards for gems/mature, 2-line why-it's-a-gem) */

// ── CURSOR ──────────────────────────────────────
const cursor = document.getElementById('cursor');
const cursorRing = document.getElementById('cursorRing');
let mx = -100, my = -100, rx = -100, ry = -100;
document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  cursor.style.left = mx + 'px'; cursor.style.top = my + 'px';
});
(function animRing(){
  rx += (mx - rx)*0.12; ry += (my - ry)*0.12;
  cursorRing.style.left = rx+'px'; cursorRing.style.top = ry+'px';
  requestAnimationFrame(animRing);
})();
document.querySelectorAll('a, button, select, input, .card, .rated-card, .gem-card, .mat-card, .char-wrap, .s-item').forEach(el => {
  el.addEventListener('mouseenter', () => { cursor.style.width='18px'; cursor.style.height='18px'; cursorRing.style.width='48px'; cursorRing.style.height='48px'; });
  el.addEventListener('mouseleave', () => { cursor.style.width='10px'; cursor.style.height='10px'; cursorRing.style.width='32px'; cursorRing.style.height='32px'; });
});

// ── SCROLL PROGRESS ────────────────────────────
const progressBar = document.getElementById('progressBar');
window.addEventListener('scroll', () => {
  const p = window.scrollY / (document.body.scrollHeight - window.innerHeight) * 100;
  progressBar.style.width = p + '%';
});

// ── BG CANVAS ───────────────────────────────────
const canvas = document.getElementById('bg');
const ctx = canvas.getContext('2d');
let W, H, particles = [];
function resizeCanvas(){ W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; }
resizeCanvas();
window.addEventListener('resize', resizeCanvas);
for (let i=0; i<55; i++) particles.push({ x:Math.random()*window.innerWidth, y:Math.random()*window.innerHeight, r:Math.random()*1.5+0.3, dx:(Math.random()-0.5)*0.3, dy:(Math.random()-0.5)*0.3, a:Math.random()*0.6+0.1 });
(function drawParticles(){
  ctx.clearRect(0,0,W,H);
  particles.forEach(p => {
    ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI*2);
    ctx.fillStyle = `rgba(230,57,70,${p.a})`; ctx.fill();
    p.x += p.dx; p.y += p.dy;
    if (p.x<0||p.x>W) p.dx*=-1; if (p.y<0||p.y>H) p.dy*=-1;
  });
  requestAnimationFrame(drawParticles);
})();

// ── TOAST ───────────────────────────────────────
const toastEl = document.getElementById('toast');
let toastTimer;
function showToast(msg){ toastEl.textContent = msg; toastEl.classList.add('on'); clearTimeout(toastTimer); toastTimer = setTimeout(()=>toastEl.classList.remove('on'), 2800); }

// ── FAVOURITES ──────────────────────────────────
let favs = JSON.parse(localStorage.getItem('animex_favs') || '[]');
function saveFavs(){ localStorage.setItem('animex_favs', JSON.stringify(favs)); document.getElementById('favCount').textContent = favs.length; renderFavPanel(); }
function toggleFav(id){
  const anime = TOP10.find(a => a.id === id);
  if (!anime) return;
  const idx = favs.findIndex(f => f.id === id);
  if (idx === -1) { favs.push({ id:anime.id, title:anime.title, rating:anime.rating, image:anime.image }); showToast(`♥ Added: ${anime.title}`); }
  else { favs.splice(idx, 1); showToast(`✕ Removed: ${anime.title}`); }
  saveFavs();
  document.querySelectorAll(`.card-fav[data-id="${id}"]`).forEach(btn => btn.classList.toggle('on', favs.some(f => f.id === id)));
}
function renderFavPanel(){
  const list = document.getElementById('favList');
  if (favs.length === 0) { list.innerHTML = '<div class="empty-fav">No favourites yet.<br><br>Click ♥ on any card.</div>'; return; }
  list.innerHTML = favs.map(f => `
    <div class="fav-item">
      <img class="fav-thumb" src="${f.image}" alt="${f.title}" onerror="this.style.background='var(--bg3)'"/>
      <div class="fav-info"><div class="fav-title">${f.title}</div><div class="fav-rating">★ ${f.rating}</div></div>
      <button class="fav-rm" onclick="toggleFav(${f.id})">✕</button>
    </div>`).join('');
}
const favPanel = document.getElementById('favPanel');
const backdrop = document.getElementById('backdrop');
document.getElementById('favBtn').addEventListener('click', () => { favPanel.classList.add('on'); backdrop.classList.add('on'); renderFavPanel(); });
document.getElementById('favClose').addEventListener('click', closeFavPanel);
backdrop.addEventListener('click', closeFavPanel);
function closeFavPanel(){ favPanel.classList.remove('on'); backdrop.classList.remove('on'); }
document.getElementById('favCount').textContent = favs.length;

// ── THEME TOGGLE ────────────────────────────────
const themeBtn = document.getElementById('themeBtn');
let isDark = true;
themeBtn.addEventListener('click', () => {
  isDark = !isDark;
  document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
  themeBtn.textContent = isDark ? '◐' : '○';
  showToast(isDark ? 'Dark mode' : 'Light mode');
});

// ── SEARCH ──────────────────────────────────────
const searchWrap = document.getElementById('searchWrap');
const searchInput = document.getElementById('searchInput');
const searchOut = document.getElementById('searchOut');
document.getElementById('searchBtn').addEventListener('click', openSearch);
document.getElementById('searchX').addEventListener('click', closeSearch);
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeSearch();
  if ((e.ctrlKey || e.metaKey) && e.key === 'k') { e.preventDefault(); openSearch(); }
});
function openSearch(){ searchWrap.classList.add('on'); setTimeout(() => searchInput.focus(), 80); }
function closeSearch(){ searchWrap.classList.remove('on'); searchInput.value = ''; searchOut.innerHTML = ''; }

const allAnime = [
  ...TOP10,
  ...MOST_RATED.map((a,i) => ({ id:100+i, title:a.title, rating:a.rating, genres:[], image:a.img, rank:null })),
  ...UNDERRATED.map((a,i) => ({ id:200+i, title:a.title, rating:a.rating, genres:[], image:a.img, rank:null })),
  ...MATURE_ANIME.map((a,i) => ({ id:300+i, title:a.title, rating:a.rating, genres:[], image:a.img, rank:null }))
];
searchInput.addEventListener('input', () => {
  const q = searchInput.value.toLowerCase().trim();
  if (!q) { searchOut.innerHTML = ''; return; }
  const results = allAnime.filter(a => a.title.toLowerCase().includes(q)).slice(0, 8);
  if (results.length === 0) { searchOut.innerHTML = '<div class="s-item"><span>No results found</span></div>'; return; }
  searchOut.innerHTML = results.map(a => `
    <div class="s-item" onclick="${a.rank ? `openModal(TOP10.find(x=>x.id===${a.id}))` : ''}">
      <span class="s-rank">${a.rank ? '#'+a.rank : '—'}</span><span>${a.title}</span><span class="s-rating">★ ${a.rating}</span>
    </div>`).join('');
});

// ── MODAL ───────────────────────────────────────
const modal = document.getElementById('modal');
const modalIn = document.getElementById('modalIn');
document.getElementById('modalX').addEventListener('click', closeModal);
modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
function openModal(anime){
  const isFav = favs.some(f => f.id === anime.id);
  modalIn.innerHTML = `
    <div class="modal-hero">
      <img src="${anime.image}" alt="${anime.title}" onerror="this.style.display='none'"/>
      <div class="modal-hero-ov"></div>
      <div class="modal-htitle"><h2>${anime.title}</h2><p>${anime.japanese||''} · ${anime.studio||''} · ${anime.year||''}</p></div>
    </div>
    <div class="modal-body">
      <div class="modal-stats">
        <div class="mstat"><span class="mstat-v">${anime.rating}</span><div class="mstat-k">Rating</div></div>
        <div class="mstat"><span class="mstat-v">${anime.episodes||'—'}</span><div class="mstat-k">Episodes</div></div>
        <div class="mstat"><span class="mstat-v">${anime.status||'—'}</span><div class="mstat-k">Status</div></div>
      </div>
      <p class="modal-synopsis">${anime.synopsis||''}</p>
      ${anime.curatorsNote ? `<div class="curator-note-box"><strong>Curator's Note</strong>${anime.curatorsNote}</div>` : ''}
      ${anime.deepTake ? `<div class="deep-take-box"><h4>Deep Take</h4><p>${anime.deepTake}</p></div>` : ''}
      <div class="modal-links">
        ${(anime.links||[]).map(l => `<a class="ml-link" href="${l.url}" target="_blank">${l.icon} ${l.label}</a>`).join('')}
        ${anime.id < 100 ? `<button class="ml-link ml-fav" onclick="toggleFav(${anime.id});closeModal();">♥ ${isFav ? 'Saved' : 'Save'}</button>` : ''}
      </div>
    </div>`;
  modal.classList.add('on'); document.body.style.overflow = 'hidden';
}
function closeModal(){ modal.classList.remove('on'); document.body.style.overflow = ''; }

// ── CURATOR SECTION ─────────────────────────────
document.getElementById('curatorAvatar').src = CURATOR.avatar;
document.getElementById('curatorName').textContent = CURATOR.name;
document.getElementById('curatorCollege').textContent = `${CURATOR.dept} · ${CURATOR.college}`;
document.getElementById('curatorBio').textContent = CURATOR.bio;
document.getElementById('curatorWatching').textContent = CURATOR.watching;
const statsEl = document.getElementById('curatorStats');
statsEl.innerHTML = `
  <div class="c-stat"><span class="c-stat-n">${CURATOR.stats.watched}</span><div class="c-stat-l">Anime Watched</div></div>
  <div class="c-stat"><span class="c-stat-n">${CURATOR.stats.episodes}</span><div class="c-stat-l">Episodes</div></div>
  <div class="c-stat"><span class="c-stat-n">${CURATOR.stats.years}</span><div class="c-stat-l">Years Watching</div></div>
  <div class="c-stat"><span class="c-stat-n">${CURATOR.stats.dropped}</span><div class="c-stat-l">Dropped</div></div>`;

// ── HERO FLOATING CARDS ──────────────────────────
const heroFloat = document.getElementById('heroFloat');
const floatItems = TOP10.slice(0, 5);
const positions = [
  { top:'15%', right:'22%', rotate:'-6deg', scale:0.95 },
  { top:'28%', right:'5%',  rotate:'4deg',  scale:1.05 },
  { top:'48%', right:'28%', rotate:'-3deg', scale:0.9 },
  { top:'55%', right:'8%',  rotate:'7deg',  scale:1.0 },
  { top:'10%', right:'40%', rotate:'2deg',  scale:0.88 }
];
floatItems.forEach((a,i) => {
  const p = positions[i];
  const el = document.createElement('div');
  el.className = 'float-card';
  el.style.cssText = `top:${p.top};right:${p.right};transform:rotate(${p.rotate}) scale(${p.scale})`;
  el.innerHTML = `<img src="${a.image}" alt="${a.title}" onerror="this.parentElement.style.display='none'"/>`;
  heroFloat.appendChild(el);
});

// ── GENRE FILTERS ───────────────────────────────
const allGenres = [...new Set(TOP10.flatMap(a => a.genres))];
const genreFilters = document.getElementById('genreFilters');
let activeGenre = 'All';
const allChip = document.createElement('button');
allChip.className = 'chip on'; allChip.textContent = 'All';
allChip.addEventListener('click', () => { activeGenre = 'All'; updateGenreChips(); renderTop10(); });
genreFilters.appendChild(allChip);
allGenres.forEach(g => {
  const chip = document.createElement('button'); chip.className = 'chip'; chip.textContent = g;
  chip.addEventListener('click', () => { activeGenre = g; updateGenreChips(); renderTop10(); });
  genreFilters.appendChild(chip);
});
function updateGenreChips(){ document.querySelectorAll('.chip').forEach(c => c.classList.toggle('on', c.textContent === activeGenre)); }

// ── USER RATINGS ────────────────────────────────
let userRatings = JSON.parse(localStorage.getItem('animex_ratings') || '{}');
function getUserRating(id){ return userRatings[id] || 0; }
function setUserRating(id, val){ userRatings[id] = val; localStorage.setItem('animex_ratings', JSON.stringify(userRatings)); }

// ── TOP 10 RENDER ───────────────────────────────
const grid = document.getElementById('top10Grid');
const sortSel = document.getElementById('sortSel');
sortSel.addEventListener('change', renderTop10);

function renderTop10(){
  let data = [...TOP10];
  if (activeGenre !== 'All') data = data.filter(a => a.genres.includes(activeGenre));
  const sort = sortSel.value;
  if (sort === 'rating') data.sort((a,b) => b.rating - a.rating);
  else if (sort === 'alpha') data.sort((a,b) => a.title.localeCompare(b.title));
  else if (sort === 'year') data.sort((a,b) => b.year - a.year);
  else if (sort === 'votes') data.sort((a,b) => b.votes - a.votes);
  else data.sort((a,b) => a.rank - b.rank);

  grid.innerHTML = data.map((a) => {
    const isFav = favs.some(f => f.id === a.id);
    const userR = getUserRating(a.id);
    const votesK = a.votes >= 1000 ? (a.votes/1000).toFixed(0) + 'K' : a.votes;
    return `
      <div class="card">
        <div class="card-img">
          <img src="${a.image}" alt="${a.title}" loading="lazy" onerror="this.style.display='none';this.parentElement.style.background='linear-gradient(135deg,${a.color},#222)'"/>
          <div class="card-grad"></div>
          <div class="card-top">
            <span class="card-rank-badge">#${a.rank}</span>
            <span class="card-badge-tag">${a.badge}</span>
          </div>
          <button class="card-fav ${isFav ? 'on' : ''}" data-id="${a.id}" onclick="event.stopPropagation();toggleFav(${a.id})">♥</button>
          <div class="accentbar" style="background:${a.color}"></div>
        </div>
        <div class="card-body">
          <div class="jp-title">${a.japanese}</div>
          <div class="card-title">${a.title}</div>
          <div class="card-genres">${a.genres.map(g => `<span class="g-tag">${g}</span>`).join('')}</div>
          <div class="card-row">
            <span class="card-rating">★ ${a.rating} / 10</span>
            <span class="card-studio">${a.studio}</span>
          </div>
          <div class="community-bar">
            <div class="cb-label">Community · ${a.communityRating}/5</div>
            <div class="cb-track"><div class="cb-fill" style="width:${(a.communityRating/5)*100}%"></div></div>
            <div class="cb-votes">${votesK} votes</div>
          </div>
          <div class="star-row">
            ${[1,2,3,4,5].map(n => `<span class="s ${n <= userR ? 'on' : ''}" onclick="rateCard(${a.id},${n},this)">★</span>`).join('')}
          </div>
          <div class="card-status ${a.status === 'Ongoing' ? 'ongoing' : 'completed'}">${a.status}</div>
          <div class="card-links">
            ${(a.links||[]).map(l => `<a class="c-link ${l.label === 'Netflix' ? 'nf' : ''}" href="${l.url}" target="_blank">${l.icon} ${l.label}</a>`).join('')}
          </div>
          <button class="card-more" onclick="openModal(TOP10.find(x => x.id === ${a.id}))">More Details ↗</button>
        </div>
      </div>`;
  }).join('');
}
function rateCard(id, val, el){
  setUserRating(id, val);
  const row = el.closest('.star-row');
  row.querySelectorAll('.s').forEach((s,i) => s.classList.toggle('on', i < val));
  showToast(`★ Rated ${val}/5 for ${TOP10.find(a => a.id === id)?.title}`);
}
renderTop10();

// ── MOST RATED RENDER (image-based) ─────────────
const ratedGrid = document.getElementById('ratedGrid');
ratedGrid.innerHTML = MOST_RATED.map((a) => `
  <div class="rated-card">
    <img class="rated-thumb" src="${a.img}" alt="${a.title}" loading="lazy" onerror="this.style.display='none'"/>
    <div class="rated-info">
      <div class="rated-title">${a.title}</div>
      <div class="rated-sub">${a.studio} · ${a.year}</div>
      <div class="rated-bar"><div class="rated-bar-fill" style="width:${(a.rating/10)*100}%"></div></div>
      <div class="rated-num">★ ${a.rating} · ${a.votes} votes</div>
    </div>
    <span class="rated-tag">${a.tag}</span>
  </div>`).join('');

// ── UNDERRATED RENDER (image + 2-line whyGem) ───
const underratedGrid = document.getElementById('underratedGrid');
underratedGrid.innerHTML = UNDERRATED.map((a) => `
  <div class="gem-card">
    <div class="gem-img"><img src="${a.img}" alt="${a.title}" loading="lazy" onerror="this.style.display='none'"/></div>
    <div class="gem-body">
      <div class="gem-title">${a.title}</div>
      <div class="gem-jp">${a.japanese}</div>
      <span class="gem-tag">${a.tag}</span>
      <div class="gem-rating">★ ${a.rating} · ${a.studio} · ${a.year}</div>
      <div class="gem-why-block">
        <h4>Why it's a gem</h4>
        <p>${a.whyGem}</p>
      </div>
    </div>
  </div>`).join('');

// ── MATURE RENDER (image + 2-line whyGem) ───────
const matureGrid = document.getElementById('matureGrid');
matureGrid.innerHTML = MATURE_ANIME.map((a) => `
  <div class="mat-card">
    <div class="mat-img"><img src="${a.img}" alt="${a.title}" loading="lazy" onerror="this.style.display='none'"/></div>
    <div class="mat-body">
      <div class="mat-title">${a.title}</div>
      <span class="mat-age">${a.age}</span>
      <div class="mat-warn">⚠ ${a.warning}</div>
      <div class="mat-why-block">
        <h4>Why it's a gem</h4>
        <p>${a.whyGem}</p>
      </div>
      <div class="mat-rating">★ ${a.rating} / 10</div>
    </div>
  </div>`).join('');

// ── CHARACTERS RENDER ───────────────────────────
const charCircles = document.getElementById('charCircles');
charCircles.innerHTML = CHARACTERS.map((c) => `
  <div class="char-wrap">
    <div class="char-circle"><img src="${c.img}" alt="${c.name}" loading="lazy" onerror="this.style.display='none'"/></div>
    <div class="char-name">${c.name}</div>
    <div class="char-anime">${c.anime}</div>
    <div class="char-trait">${c.trait}</div>
  </div>`).join('');

// ── COMMUNITY QUOTES RENDER ─────────────────────
const quotesGrid = document.getElementById('quotesGrid');
quotesGrid.innerHTML = COMMUNITY_QUOTES.map((q) => `
  <div class="quote-card">
    <div class="quote-head">
      <div class="q-avatar"><img src="${q.avatar}" alt="${q.name}"/></div>
      <div><div class="q-name">${q.name}</div><div class="q-college">${q.college}</div></div>
    </div>
    <div class="quote-text">"${q.quote}"</div>
    <div class="q-anime">— ${q.anime}</div>
  </div>`).join('');

// ── RATE BOX ────────────────────────────────────
const rateSelect = document.getElementById('rateSelect');
const bigStars = document.getElementById('bigStars');
const rateMsg = document.getElementById('rateMsg');
rateSelect.innerHTML = `<option value="">— Pick an anime —</option>` + TOP10.map(a => `<option value="${a.id}">${a.title}</option>`).join('');
let pendingRating = 0;
bigStars.innerHTML = [1,2,3,4,5].map(n => `<span class="big-s" data-val="${n}">★</span>`).join('');
bigStars.querySelectorAll('.big-s').forEach(s => {
  s.addEventListener('mouseenter', () => { const v = +s.dataset.val; bigStars.querySelectorAll('.big-s').forEach((x,i) => x.classList.toggle('on', i < v)); });
  s.addEventListener('mouseleave', () => { bigStars.querySelectorAll('.big-s').forEach((x,i) => x.classList.toggle('on', i < pendingRating)); });
  s.addEventListener('click', () => {
    const id = +rateSelect.value;
    if (!id) { rateMsg.textContent = 'Please select an anime first!'; rateMsg.style.color = 'var(--red)'; return; }
    pendingRating = +s.dataset.val;
    setUserRating(id, pendingRating);
    bigStars.querySelectorAll('.big-s').forEach((x,i) => x.classList.toggle('on', i < pendingRating));
    const title = TOP10.find(a => a.id === id)?.title;
    rateMsg.textContent = `★ Rated ${pendingRating}/5 for ${title}! Thank you.`;
    rateMsg.style.color = 'var(--green)';
    showToast(`★ Rated ${pendingRating}/5 for ${title}`);
    renderTop10();
  });
});
rateSelect.addEventListener('change', () => {
  const id = +rateSelect.value;
  pendingRating = getUserRating(id);
  bigStars.querySelectorAll('.big-s').forEach((x,i) => x.classList.toggle('on', i < pendingRating));
  rateMsg.textContent = pendingRating ? `Your current rating: ${pendingRating}/5` : '';
  rateMsg.style.color = 'var(--dim)';
});

// ── SCROLL REVEAL ───────────────────────────────
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.style.opacity = '1'; e.target.style.transform = 'translateY(0)'; }
  });
}, { threshold: 0.08 });
document.querySelectorAll('.card, .rated-card, .gem-card, .mat-card, .quote-card, .char-wrap').forEach(el => {
  el.style.opacity = '0'; el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity 0.55s ease, transform 0.55s ease';
  revealObserver.observe(el);
});

// ── NAV ACTIVE HIGHLIGHT ────────────────────────
const navLinks = document.querySelectorAll('.nav-mid a');
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  let cur = '';
  sections.forEach(s => { if (window.scrollY >= s.offsetTop - 120) cur = s.id; });
  navLinks.forEach(a => { a.style.color = a.getAttribute('href') === '#' + cur ? 'var(--text)' : ''; });
}, { passive: true });

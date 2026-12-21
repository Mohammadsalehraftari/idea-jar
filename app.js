const $ = s => document.querySelector(s);
const root = document.documentElement;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
// storage can be blocked in some browsers, so never let it break the page
const load = k => { try { return localStorage.getItem(k); } catch { return null; } };
const save = (k, v) => { try { localStorage.setItem(k, v); } catch {} };

let lang = load('lang') === 'fa' ? 'fa' : 'en';
let filter = 'all';

// ---- theme ----
root.dataset.theme = load('theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
$('#theme').onclick = () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  save('theme', root.dataset.theme);
};

// ---- ideas ----
function renderCards() {
  const t = TEXT[lang], q = $('#search').value.trim().toLowerCase();
  const found = IDEAS.filter(i => (filter === 'all' || i.stage === filter) && (i[lang].name + ' ' + i[lang].short).toLowerCase().includes(q));
  $('#grid').replaceChildren(...found.map(idea => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'card';
    for (const [tag, text] of [['small', t[idea.stage]], ['h3', idea[lang].name], ['span', idea[lang].short]]) {
      const el = document.createElement(tag);
      el.textContent = text;
      card.append(el);
    }
    card.onclick = () => {
      $('#detail small').textContent = t[idea.stage];
      $('#detail h3').textContent = idea[lang].name;
      $('#detail p').textContent = idea[lang].more;
      $('#detail').showModal();
    };
    // 3D tilt that follows the pointer
    card.onpointermove = e => {
      if (calm || e.pointerType !== 'mouse') return;
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(700px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg)`;
    };
    card.onpointerleave = () => card.style.transform = '';
    return card;
  }));
  $('#empty').hidden = found.length > 0;
}

function renderFilters() {
  $('#filters').replaceChildren(...['all', 'thought', 'exploring', 'building'].map(key => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = TEXT[lang][key];
    b.setAttribute('aria-pressed', key === filter);
    b.onclick = () => { filter = key; renderFilters(); renderCards(); };
    return b;
  }));
}

function renderAll() {
  root.lang = lang;
  root.dir = lang === 'fa' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-t]').forEach(el => el.textContent = TEXT[lang][el.dataset.t]);
  $('#search').placeholder = TEXT[lang].search;
  $('#search').setAttribute('aria-label', TEXT[lang].search);
  $('#lang').textContent = lang === 'en' ? 'فارسی' : 'English';
  renderFilters();
  renderCards();
}

$('#search').oninput = renderCards;
$('#lang').onclick = () => { lang = lang === 'en' ? 'fa' : 'en'; save('lang', lang); renderAll(); };
$('#contact').href = CONTACT_URL;
renderAll();

// ---- 3D: a soft glass gem with orbiting pearls ----
function start3D() {
  const canvas = $('#orb');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
  camera.position.z = 8;
  scene.add(new THREE.AmbientLight(0xffffff, 0.55));
  for (const [color, x, y] of [[0xa9afff, -4, 3], [0x8fe8da, 4, -2], [0xffc4dd, 2, 4]]) {
    const light = new THREE.PointLight(color, 0.9);
    light.position.set(x, y, 4);
    scene.add(light);
  }
  const group = new THREE.Group();
  scene.add(group);
  const material = (color, opacity = 1) => new THREE.MeshPhongMaterial({ color, shininess: 100, transparent: opacity < 1, opacity });
  const gem = new THREE.Mesh(new THREE.IcosahedronGeometry(1.5, 1), material(0x9ea5ff, 0.85));
  gem.material.flatShading = true;
  group.add(gem);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(2.3, 0.02, 8, 100), material(0xb9bdf5));
  ring.rotation.x = 1.25;
  group.add(ring);
  const pearls = [0xffc4dd, 0x8fe8da, 0xffe1a8].map(color => {
    const p = new THREE.Mesh(new THREE.SphereGeometry(0.22, 24, 24), material(color));
    group.add(p);
    return p;
  });

  const pointer = { x: 0, y: 0 };
  addEventListener('pointermove', e => { pointer.x = e.clientX / innerWidth - 0.5; pointer.y = e.clientY / innerHeight - 0.5; });
  function resize() {
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
    camera.aspect = canvas.clientWidth / canvas.clientHeight;
    camera.updateProjectionMatrix();
  }
  addEventListener('resize', resize);
  resize();

  function draw(time) {
    const s = calm ? 0 : time / 1000;
    gem.rotation.set(s * 0.12, s * 0.18, 0);
    group.rotation.y += (pointer.x * 0.6 - group.rotation.y) * 0.04;
    group.rotation.x += (pointer.y * 0.4 - group.rotation.x) * 0.04;
    pearls.forEach((p, i) => {
      const a = s * 0.4 + i * 2.1;
      p.position.set(Math.cos(a) * 2.3, -Math.sin(a) * 0.72, Math.sin(a) * 2.18);
    });
    renderer.render(scene, camera);
    if (!calm) requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
}
// if 3D is unavailable the rest of the page still works
try { start3D(); } catch { $('#orb').hidden = true; }

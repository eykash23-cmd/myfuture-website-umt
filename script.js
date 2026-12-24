const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');

function setMenu(open) {
  mainNav.classList.toggle('open', open);
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
}

menuToggle.addEventListener('click', () => setMenu(!mainNav.classList.contains('open')));
mainNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && mainNav.classList.contains('open')) {
    setMenu(false);
    menuToggle.focus();
  }
});

/* Mini eksplorasi minat */
const questions = [
  { q: 'Apakah aktiviti yang paling menarik bagi anda?', a: [['Membantu dan berinteraksi dengan orang lain', 'people'], ['Mencipta idea, menulis atau menghasilkan sesuatu', 'ideas'], ['Mengendalikan alatan, mesin atau aktiviti praktikal', 'things'], ['Menganalisis maklumat dan menyelesaikan masalah', 'data']] },
  { q: 'Dalam tugasan berkumpulan, peranan yang anda cenderung pilih ialah…', a: [['Menyelaras ahli dan memberi sokongan', 'people'], ['Mencadangkan idea dan persembahan kreatif', 'ideas'], ['Mengurus bahan dan melaksanakan tugasan', 'things'], ['Menyusun maklumat dan membuat analisis', 'data']] },
  { q: 'Persekitaran kerja yang anda suka ialah…', a: [['Banyak berkomunikasi dengan orang', 'people'], ['Bebas berkarya dan mencuba idea', 'ideas'], ['Aktif, praktikal dan melibatkan peralatan', 'things'], ['Teratur, fokus dan berasaskan maklumat', 'data']] },
  { q: 'Apakah perkara yang paling memberi kepuasan kepada anda?', a: [['Melihat orang lain mendapat manfaat', 'people'], ['Menghasilkan sesuatu yang unik', 'ideas'], ['Menyiapkan hasil kerja yang boleh dilihat', 'things'], ['Menemui jawapan kepada sesuatu masalah', 'data']] },
  { q: 'Pilih kemahiran yang paling ingin anda kembangkan.', a: [['Komunikasi dan kepimpinan', 'people'], ['Reka bentuk dan kreativiti', 'ideas'], ['Kemahiran teknikal dan amali', 'things'], ['Penyelidikan dan pemikiran analitik', 'data']] }
];
const labels = {
  people: ['Berorientasikan manusia', 'Anda mungkin menikmati aktiviti yang melibatkan komunikasi, sokongan dan kerjasama. Terokai bidang pendidikan, kaunseling, kesihatan atau sumber manusia.'],
  ideas: ['Kreatif dan inovatif', 'Anda mungkin suka menjana idea dan menghasilkan sesuatu. Terokai bidang reka bentuk, media, penulisan atau komunikasi.'],
  things: ['Praktikal dan teknikal', 'Anda mungkin gemar belajar melalui pengalaman dan aktiviti hands-on. Terokai bidang teknikal, kejuruteraan atau kemahiran vokasional.'],
  data: ['Analitik dan penyelesaian masalah', 'Anda mungkin suka memahami maklumat dan mencari pola. Terokai bidang teknologi, sains, penyelidikan atau kewangan.']
};

let current = 0;
let answers = [];
const questionEl = document.getElementById('question');
const choicesEl = document.getElementById('choices');
const next = document.getElementById('nextQuestion');
const step = document.getElementById('stepCount');
const bar = document.getElementById('progressBar');
const result = document.getElementById('quizResult');

function render() {
  const item = questions[current];
  questionEl.textContent = item.q;
  step.textContent = `Soalan ${current + 1} daripada ${questions.length}`;
  bar.style.width = `${(current + 1) / questions.length * 100}%`;
  choicesEl.innerHTML = '';
  item.a.forEach(([label, value]) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'choice' + (answers[current] === value ? ' selected' : '');
    b.setAttribute('aria-pressed', String(answers[current] === value));
    b.textContent = label;
    b.addEventListener('click', () => {
      answers[current] = value;
      choicesEl.querySelectorAll('.choice').forEach(x => {
        x.classList.toggle('selected', x === b);
        x.setAttribute('aria-pressed', String(x === b));
      });
      next.disabled = false;
    });
    choicesEl.appendChild(b);
  });
  next.textContent = current === questions.length - 1 ? 'Lihat ringkasan →' : 'Seterusnya →';
  next.disabled = !answers[current];
  result.hidden = true;
}

next.addEventListener('click', () => {
  if (!answers[current]) return;
  if (current < questions.length - 1) {
    current++;
    render();
    return;
  }
  const tally = { people: 0, ideas: 0, things: 0, data: 0 };
  answers.forEach(a => tally[a]++);
  const top = Math.max(...Object.values(tally));
  const keys = Object.keys(tally).filter(k => tally[k] === top);
  result.innerHTML = keys.map(k => `<p><strong>Corak minat yang paling banyak dipilih: ${labels[k][0]}</strong><br>${labels[k][1]}</p>`).join('') +
    '<p><strong>Langkah seterusnya:</strong> berbincang dengan guru kaunseling atau kaunselor kerjaya untuk penerokaan yang lebih menyeluruh. Jawapan ini bukan keputusan muktamad tentang kerjaya anda.</p>';
  const see = document.createElement('button');
  see.type = 'button';
  see.className = 'button primary';
  see.textContent = 'Lihat kerjaya berkaitan →';
  see.addEventListener('click', () => {
    filterCareers(keys[0]);
    document.getElementById('kerjaya').scrollIntoView();
  });
  result.appendChild(see);
  result.hidden = false;
  next.textContent = 'Selesai';
  next.disabled = true;
});

document.getElementById('restartQuiz').addEventListener('click', () => {
  current = 0;
  answers = [];
  render();
});
render();

/* Penapis kerjaya */
const filters = document.querySelectorAll('.filter');

function filterCareers(key) {
  filters.forEach(f => f.setAttribute('aria-pressed', String(f.dataset.filter === key)));
  let shown = 0;
  document.querySelectorAll('.career-card').forEach(card => {
    const match = key === 'all' || card.dataset.minat.split(' ').includes(key);
    card.hidden = !match;
    if (match) shown++;
  });
  document.getElementById('filterStatus').textContent = `${shown} bidang kerjaya dipaparkan.`;
}

filters.forEach(f => f.addEventListener('click', () => filterCareers(f.dataset.filter)));

/* Kongsi pautan */
const SITE_URL = 'https://myfuture-website-umt.vercel.app/';

document.querySelectorAll('.share-button').forEach(button => {
  const status = button.closest('section').querySelector('.share-status');
  button.addEventListener('click', async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: 'MYFUTURE', text: 'Kenali potensi anda hari ini!', url: SITE_URL });
        return;
      } catch (error) {
        if (error.name === 'AbortError') return;
      }
    }
    try {
      await navigator.clipboard.writeText(SITE_URL);
      status.textContent = 'Pautan telah disalin.';
    } catch {
      status.textContent = `Salin pautan ini: ${SITE_URL}`;
    }
  });
});

/* Kandungan daripada maklumat.js */
const PLACEHOLDER_AVATAR = 'images/avatar.svg';
const PENDING = 'Akan dikemas kini';

function el(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}

const isWebLink = value => /^https?:\/\//i.test(value || '');
const externalLink = (href, text, className = '') => el('a', { href, textContent: text, className, target: '_blank', rel: 'noopener' });

function renderTeam(members) {
  const grid = document.getElementById('teamGrid');
  members.forEach(person => {
    const photo = el('img', { src: person.gambar || PLACEHOLDER_AVATAR, width: 160, height: 160, loading: 'lazy', alt: person.gambar ? `Gambar profil ${person.nama}` : `Ruang gambar profil ${person.nama}` });
    photo.addEventListener('error', () => { photo.src = PLACEHOLDER_AVATAR; }, { once: true });
    const details = el('dl', {},
      el('dt', { textContent: 'Institusi pengajian' }), el('dd', { textContent: person.institusi }),
      el('dt', { textContent: 'Program pengajian' }), el('dd', { textContent: person.program }),
      el('dt', { textContent: 'Peranan dalam MYFUTURE' }), el('dd', { textContent: person.peranan }));
    grid.append(el('li', { className: 'team-card' },
      photo,
      el('h3', { textContent: person.nama }),
      el('p', { className: 'team-role', textContent: 'Kaunselor Pelatih' }),
      el('p', { className: 'team-bio', textContent: person.pengenalan }),
      details));
  });
}

function renderGallery(items) {
  const grid = document.getElementById('galleryGrid');
  const dialog = document.getElementById('lightbox');
  const full = document.getElementById('lightboxImage');
  items.forEach(item => {
    if (!item.gambar) {
      grid.append(el('li', { className: 'gallery-empty' }, el('strong', { textContent: item.tajuk }), el('span', { textContent: 'Ruang untuk gambar sebenar program' })));
      return;
    }
    const button = el('button', { type: 'button' },
      el('img', { src: item.gambar, alt: item.huraian || item.tajuk, loading: 'lazy' }),
      el('span', { textContent: item.tajuk }));
    button.addEventListener('click', () => {
      full.src = item.gambar;
      full.alt = item.huraian || item.tajuk;
      document.getElementById('lightboxTitle').textContent = item.tajuk;
      dialog.showModal();
    });
    grid.append(el('li', {}, button));
  });
  dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
}

function renderSocial(social) {
  const list = document.getElementById('socialLinks');
  Object.entries(social).forEach(([name, url]) => {
    list.append(el('li', {}, isWebLink(url) ? externalLink(url, name) : el('span', { textContent: `${name}: akan dikemas kini` })));
  });
}

function renderContact(contact) {
  const grid = document.getElementById('contactGrid');
  const phoneDigits = (contact.telefon || '').replace(/[^\d+]/g, '');
  const waDigits = (contact.whatsapp || '').replace(/\D/g, '');
  const rows = [
    ['E-mel', contact.emel, contact.emel && `mailto:${contact.emel}`],
    ['Telefon', contact.telefon, phoneDigits && `tel:${phoneDigits}`],
    ['WhatsApp', contact.whatsapp, waDigits && `https://wa.me/${waDigits}`],
    ['Lokasi', contact.lokasi],
    ['Waktu dihubungi', contact.waktu]
  ];
  rows.forEach(([label, value, href]) => {
    let content;
    if (!value) content = el('span', { className: 'pending', textContent: PENDING });
    else if (href) content = isWebLink(href) ? externalLink(href, value) : el('a', { href, textContent: value });
    else content = el('span', { textContent: value });
    grid.append(el('li', {}, el('strong', { textContent: label }), content));
  });

  const actions = document.getElementById('contactActions');
  if (isWebLink(contact.borangPertanyaan)) actions.append(externalLink(contact.borangPertanyaan, 'Hantar pertanyaan sesi ↗', 'button primary'));
  if (isWebLink(contact.borangMaklumBalas)) {
    actions.append(externalLink(contact.borangMaklumBalas, 'Beri maklum balas ↗', 'button outline'));
    Object.assign(document.getElementById('feedbackAction'), { href: contact.borangMaklumBalas, target: '_blank', rel: 'noopener' });
  }
  if (!actions.children.length) actions.append(el('p', { className: 'pending', textContent: 'Borang pertanyaan dan maklum balas rasmi akan dipaparkan di sini apabila tersedia.' }));
}

if (typeof MYFUTURE !== 'undefined') {
  if (MYFUTURE.poster) {
    document.getElementById('mainPoster').src = MYFUTURE.poster;
    document.getElementById('downloadPoster').href = MYFUTURE.poster;
  }
  renderTeam(MYFUTURE.kaunselor);
  renderGallery(MYFUTURE.galeri);
  renderSocial(MYFUTURE.sosial);
  renderContact(MYFUTURE.hubungi);
}

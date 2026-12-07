
const UNSPLASH_ACCESS_KEY = '-N0lNVagrRMj2OcXMJEZCyv7hKwVFUi1Ne_I_NcQED4'
const UNSPLASH_API = 'https://api.unsplash.com';

const factBtn = document.getElementById('fact-btn');
const factText = document.getElementById('fact-text');
const factLoading = document.getElementById('fact-loading');
const factError = document.getElementById('fact-error');
const factContent = document.getElementById('fact-content');

const photoBtn = document.getElementById('photo-btn');
const photoImg = document.getElementById('capybara-photo');
const photoCaption = document.getElementById('photo-alt');
const photoLoading = document.getElementById('photo-loading');
const photoError = document.getElementById('photo-error');
const photoContainer = document.getElementById('photo-container');

const factsGrid = document.getElementById('facts-grid');
const loadMoreBtn = document.getElementById('load-more-btn');

const starterFacts = [
  "Capybaras are the largest rodents!",
  "They are great swimmers!",
  "Capybaras are herd animals",
  "Their name comes from the Tupi language!."
];

let factsOffset = 0;
const FACTS_PER_LOAD = 2;

/* ========== Helpers ========== */
function show(el) { el.classList.remove('hidden'); }
function hide(el) { el.classList.add('hidden'); }

/* ========== Random Fact (capy.lol) ========== */
async function fetchRandomFact() {
  hide(factError);
  hide(factContent);
  show(factLoading);
  factBtn.disabled = true;

  try {
    const res = await fetch(`${CAPY_API}/fact`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    const json = await res.json();
    const fact = json?.data?.fact || json?.fact || 'No fact received.';

    factText.textContent = fact;
    factText.classList.add('fade-in');
    setTimeout(() => factText.classList.remove('fade-in'), 450);

    hide(factLoading);
    show(factContent);
  } catch (err) {
    console.error('Fact fetch error:', err);
    hide(factLoading);
    show(factError);
  } finally {
    factBtn.disabled = false;
  }
}

async function fetchUnsplashPhoto() {
  const res = await fetch(
    `${UNSPLASH_API}/photos/random?query=capybara&orientation=landscape`,
    {
      headers: {
        Authorization: `Client-ID ${UNSPLASH_ACCESS_KEY}`,
        'Accept-Version': 'v1'
      }
    }
  );

  if (!res.ok) {
    throw new Error(`Unsplash HTTP ${res.status}`);
  }

  const data = await res.json();

  const imageUrl = data.urls?.regular || data.urls?.small;
  const photographer = data.user?.name || 'Unknown';
  const photographerUrl = data.user?.links?.html || 'https://unsplash.com';
  const photoPage = data.links?.html || 'https://unsplash.com';

  await new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = resolve;
    img.onerror = reject;
    img.src = imageUrl;
  });

  photoImg.src = imageUrl;
  photoImg.alt = data.alt_description || data.description || 'A capybara';

  photoCaption.innerHTML = `
    Photo by 
    <a href="${photographerUrl}?utm_source=capybara_learns&utm_medium=referral" target="_blank" rel="noopener">
      ${photographer}
    </a> 
    on 
    <a href="${photoPage}?utm_source=capybara_learns&utm_medium=referral" target="_blank" rel="noopener">
      Unsplash
    </a>
  `;
}

async function fetchCapyPhoto() {
  const metaRes = await fetch(`${CAPY_API}/capybara?json=true`);
  if (!metaRes.ok) throw new Error(`Capy API HTTP ${metaRes.status}`);

  const meta = await metaRes.json();
  const data = meta?.data || {};

  const imageUrl = `${CAPY_API}/capybara?t=${Date.now()}`;

  await new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = resolve;
    img.onerror = reject;
    img.src = imageUrl;
  });

  photoImg.src = imageUrl;
  photoImg.alt = data.alt || 'A Capybara';
  photoCaption.textContent = data.alt || 'Photo of a Capybara';
}

async function fetchRandomPhoto() {
  hide(photoError);
  hide(photoContainer);
  show(photoLoading);
  photoBtn.disabled = true;

  try {
    if (UNSPLASH_ACCESS_KEY && UNSPLASH_ACCESS_KEY.trim().length > 10) {
      await fetchUnsplashPhoto();
    } else {
      await fetchCapyPhoto();
    }

    photoImg.classList.add('fade-in');
    setTimeout(() => photoImg.classList.remove('fade-in'), 450);

    hide(photoLoading);
    show(photoContainer);
  } catch (err) {
    console.error('Photo fetch error:', err);

    try {
      await fetchCapyPhoto();
      hide(photoLoading);
      show(photoContainer);
    } catch {
      hide(photoLoading);
      show(photoError);
    }
  } finally {
    photoBtn.disabled = false;
  }
}

function renderFactItems(facts) {
  facts.forEach(fact => {
    const item = document.createElement('div');
    item.className = 'fact-item fade-in';
    item.textContent = fact;
    factsGrid.appendChild(item);
  });
}

async function loadMoreFacts() {
  loadMoreBtn.disabled = true;
  loadMoreBtn.textContent = 'Loading...';

  try {
    const res = await fetch(`${CAPY_API}/facts?from=${factsOffset}&take=${FACTS_PER_LOAD}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    const json = await res.json();
    let facts = Array.isArray(json) ? json : (json.data || []);
    facts = facts.map(f => (typeof f === 'string' ? f : f.fact || String(f)));

    if (facts.length === 0) {
      loadMoreBtn.textContent = 'No more facts';
      loadMoreBtn.disabled = true;
      return;
    }

    renderFactItems(facts);
    factsOffset += facts.length;
    loadMoreBtn.textContent = 'Load More';
  } catch (err) {
    console.error('Load more error:', err);
    const fallback = [
      "Capybaras have webbed feet!",
      "They can sleep in water!",
      "Capybaras communicate with a variety of sounds!."
    ];
    renderFactItems(fallback);
    loadMoreBtn.textContent = 'Load More Facts';
  } finally {
    loadMoreBtn.disabled = false;
  }
}

function init() {
  renderFactItems(starterFacts);
  factsOffset = starterFacts.length;

  factBtn.addEventListener('click', fetchRandomFact);
  photoBtn.addEventListener('click', fetchRandomPhoto);
  loadMoreBtn.addEventListener('click', loadMoreFacts);

  fetchRandomPhoto();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

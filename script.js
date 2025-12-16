function formatCount(n) {
  return `${n} ${n > 1 ? 'offres' : 'offre'}`;
}

function renderOptions(selectEl, options, placeholder) {
  selectEl.innerHTML = '';
  const anyOpt = document.createElement('option');
  anyOpt.value = '';
  anyOpt.textContent = placeholder;
  selectEl.appendChild(anyOpt);
  options.forEach((opt) => {
    const o = document.createElement('option');
    o.value = opt;
    o.textContent = opt;
    selectEl.appendChild(o);
  });
}

function createOfferCard(offer) {
  const li = document.createElement('li');
  li.className = 'offer-card';

  const title = document.createElement('h3');
  title.className = 'offer-title';
  title.textContent = offer.title;

  const meta = document.createElement('p');
  meta.className = 'offer-meta';
  meta.textContent = `${offer.company} • ${offer.city}`;

  const address = document.createElement('p');
  address.className = 'offer-detail';
  address.textContent = offer.address;

  const timing = document.createElement('p');
  timing.className = 'offer-detail';
  timing.textContent = `${offer.duration} • ${offer.period}`;

  const actions = document.createElement('div');
  actions.className = 'offer-actions';

  // Bouton Postuler ouvre le formulaire (modal)
  const applyBtn = document.createElement('button');
  applyBtn.type = 'button';
  applyBtn.className = 'btn btn-primary';
  applyBtn.textContent = 'Postuler';
  applyBtn.dataset.role = 'apply';
  applyBtn.dataset.offerId = String(offer.id);
  actions.appendChild(applyBtn);

  if (offer.contactEmail) {
    const a = document.createElement('a');
    a.className = 'btn btn-outline';
    a.href = `mailto:${offer.contactEmail}`;
    a.textContent = 'Contacter par email';
    actions.appendChild(a);
  }

  li.appendChild(title);
  li.appendChild(meta);
  li.appendChild(address);
  li.appendChild(timing);
  li.appendChild(actions);

  return li;
}

function applyFilters(offers, city, domain) {
  return offers.filter((o) => {
    const cityOk = city ? o.city === city : true;
    const domainOk = domain ? o.domain === domain : true;
    return cityOk && domainOk;
  });
}

function renderOffers(listEl, countEl, emptyEl, offers) {
  listEl.innerHTML = '';
  if (offers.length === 0) {
    emptyEl.hidden = false;
    countEl.textContent = formatCount(0);
    return;
  }
  emptyEl.hidden = true;
  offers.forEach((offer) => listEl.appendChild(createOfferCard(offer)));
  countEl.textContent = formatCount(offers.length);
}

document.addEventListener('DOMContentLoaded', () => {
  const citySelect = document.getElementById('citySelect');
  const domainSelect = document.getElementById('domainSelect');
  const offersList = document.getElementById('offersList');
  const resultsCount = document.getElementById('resultsCount');
  const noResults = document.getElementById('noResults');
  const modal = document.getElementById('applyModal');
  const modalTitle = document.getElementById('modalTitle');
  const applyForm = document.getElementById('applyForm');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const offerIdInput = document.getElementById('offerId');
  const villeForm = document.getElementById('villeForm');
  const domaineForm = document.getElementById('domaineForm');

  renderOptions(citySelect, CITIES, 'Toutes les villes');
  renderOptions(domainSelect, DOMAINS, 'Tous les domaines');

  const initial = applyFilters(OFFERS, citySelect.value, domainSelect.value);
  renderOffers(offersList, resultsCount, noResults, initial);

  function update() {
    const filtered = applyFilters(OFFERS, citySelect.value, domainSelect.value);
    renderOffers(offersList, resultsCount, noResults, filtered);
  }

  citySelect.addEventListener('change', update);
  domainSelect.addEventListener('change', update);

  function openModalForOffer(offer) {
    offerIdInput.value = String(offer.id);
    modalTitle.textContent = `Postuler — ${offer.title} chez ${offer.company}`;
    villeForm.value = offer.city || '';
    domaineForm.value = offer.domain || '';
    modal.hidden = false;
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.hidden = true;
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    applyForm.reset();
  }

  // Ouvrir le modal via le bouton Postuler
  offersList.addEventListener('click', (e) => {
    const target = e.target;
    if (target && target.dataset && target.dataset.role === 'apply') {
      const offerId = Number(target.dataset.offerId);
      const offer = OFFERS.find((o) => o.id === offerId);
      if (offer) openModalForOffer(offer);
    }
  });

  // Fermer via bouton Annuler ou clic sur backdrop
  closeModalBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target && e.target.getAttribute('data-close') === 'true') {
      closeModal();
    }
  });

  // Soumission du formulaire: alerte puis redirection
  applyForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Votre candidature a été envoyée avec succès.');
    closeModal();
    // Rediriger vers la page d’accueil
    window.location.href = '/';
  });
});
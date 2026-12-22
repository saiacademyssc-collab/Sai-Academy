const TOKEN_KEY = 'sai_admin_token';
const USER_KEY = 'sai_admin_user';

const state = {
  token: localStorage.getItem(TOKEN_KEY) || '',
  username: localStorage.getItem(USER_KEY) || '',
  overview: null,
  store: null,
  inquiries: [],
  reviews: [],
  activeTab: 'overview',
  courseSearch: '',
};

const $ = (sel) => document.querySelector(sel);

function esc(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function showToast(message, isError = false) {
  const el = $('#toast');
  el.textContent = message;
  el.classList.toggle('error', isError);
  el.classList.remove('hidden');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => el.classList.add('hidden'), 3200);
}

async function api(path, options = {}) {
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };
  if (state.token) {
    headers.Authorization = `Bearer ${state.token}`;
  }
  const res = await fetch(`/api/v1/admin${path}`, {
    cache: 'no-store',
    ...options,
    headers,
  });
  const data = await res.json().catch(() => ({}));

  if (res.status === 401 && path !== '/login') {
    logout(true);
    throw new Error('Session expired. Please sign in again.');
  }
  if (!res.ok) {
    const msg =
      data?.error?.details?.join(' ') ||
      data?.error?.message ||
      `Request failed (${res.status})`;
    throw new Error(msg);
  }
  return data;
}

function switchTab(tab) {
  state.activeTab = tab;
  document
    .querySelectorAll('.nav-btn')
    .forEach((btn) => btn.classList.toggle('active', btn.dataset.tab === tab));
  document
    .querySelectorAll('.tab-panel')
    .forEach((panel) => panel.classList.toggle('active', panel.id === `tab-${tab}`));

  const titles = {
    overview: ['Dashboard Overview', 'Live statistics and quick management shortcuts.'],
    courses: [
      'Courses, Domains & Sub-domains',
      'Changes saved here immediately update the live SAI Academy website.',
    ],
    inquiries: [
      'Student Enquiries',
      'Track incoming admission requests and follow up via WhatsApp or phone.',
    ],
    reviews: [
      'Student Reviews',
      'Review ratings and comments. Phone numbers are visible only to admins.',
    ],
    content: [
      'Website Texts & Offers',
      'Edit every headline, announcement bar, offer banner, and popup message live.',
    ],
    settings: [
      'Academy Info & Schedule',
      'Update contact info, offers, English/Tamil About text, and weekly hours.',
    ],
  };
  const [title, subtitle] = titles[tab] || titles.overview;
  $('#page-title').textContent = title;
  $('#page-subtitle').textContent = subtitle;
}

function openModal(title, html, onSubmit) {
  $('#modal-title').textContent = title;
  const form = $('#modal-form');
  form.innerHTML = html;
  form.onsubmit = async (e) => {
    e.preventDefault();
    try {
      await onSubmit(new FormData(form));
      closeModal();
    } catch (err) {
      showToast(err.message, true);
    }
  };
  $('#admin-modal').classList.remove('hidden');
}

function closeModal() {
  $('#admin-modal').classList.add('hidden');
  $('#modal-form').innerHTML = '';
}

function renderOverview() {
  const s = state.overview?.stats;
  if (!s) return;

  $('#stats-grid').innerHTML = `
    <div class="stat-card accent">
      <div class="stat-label">Total Courses &amp; Services</div>
      <div class="stat-value">${s.courses}</div>
    </div>
    <div class="stat-card">
      <div class="stat-label">Domains</div>
      <div class="stat-value">${s.domains}</div>
    </div>
    <div class="stat-card">
      <div class="stat-label">Sub-domains</div>
      <div class="stat-value">${s.subdomains}</div>
    </div>
    <div class="stat-card">
      <div class="stat-label">New Enquiries</div>
      <div class="stat-value">${s.newInquiries} / ${s.inquiries}</div>
    </div>
    <div class="stat-card">
      <div class="stat-label">Student Rating</div>
      <div class="stat-value">${Number(s.averageRating).toFixed(1)} &#9733;</div>
    </div>
    <div class="stat-card">
      <div class="stat-label">Reviews</div>
      <div class="stat-value">${s.reviews}</div>
    </div>
  `;

  const badge = $('#nav-new-badge');
  badge.textContent = String(s.newInquiries);
  badge.classList.toggle('hidden', s.newInquiries === 0);

  if (state.overview.updatedAt) {
    $('#last-updated-label').textContent = `Last updated: ${new Date(
      state.overview.updatedAt
    ).toLocaleString()}`;
  }
}

function renderDomains() {
  const container = $('#domains-container');
  const domains = state.store?.domains || [];
  const q = state.courseSearch.trim().toLowerCase();

  const html = domains
    .filter((d) => {
      if (!q) return true;
      if (
        d.name.toLowerCase().includes(q) ||
        d.wing.toLowerCase().includes(q)
      ) {
        return true;
      }
      return d.subdomains.some(
        (sd) =>
          sd.name.toLowerCase().includes(q) ||
          sd.courses.some(
            (c) =>
              c.name.toLowerCase().includes(q) ||
              c.summary.toLowerCase().includes(q)
          )
      );
    })
    .map(
      (d) => `
      <div class="domain-card">
        <div class="domain-head">
          <div>
            <div class="domain-meta">Domain ${esc(d.number)} &middot; ${esc(d.wing)}</div>
            <h3>${esc(d.name)}</h3>
            <p>${esc(d.description)}${d.bannerOffer ? ` &bull; <strong>${esc(d.bannerOffer)}</strong>` : ''}</p>
          </div>
          <div class="domain-actions">
            <button class="btn btn-primary btn-sm" data-action="add-subdomain" data-domain="${esc(d.id)}">+ Sub-domain</button>
            <button class="btn btn-outline btn-sm" data-action="edit-domain" data-domain="${esc(d.id)}">Edit</button>
            <button class="btn btn-danger btn-sm" data-action="delete-domain" data-domain="${esc(d.id)}">Delete</button>
          </div>
        </div>
        <div class="subdomains-wrap">
          ${
            d.subdomains.length === 0
              ? '<p class="muted-text">No sub-domains yet. Click "+ Sub-domain" to add one.</p>'
              : d.subdomains
                  .map(
                    (sd) => `
                  <div class="subdomain-block">
                    <div class="subdomain-head">
                      <div>
                        <h4>${esc(sd.name)} <span class="muted-text">(${sd.courses.length})</span></h4>
                      </div>
                      <div class="domain-actions">
                        <button class="btn btn-primary btn-sm" data-action="add-course" data-domain="${esc(d.id)}" data-sub="${esc(sd.id)}">+ Course</button>
                        <button class="btn btn-outline btn-sm" data-action="edit-subdomain" data-domain="${esc(d.id)}" data-sub="${esc(sd.id)}">Edit</button>
                        <button class="btn btn-danger btn-sm" data-action="delete-subdomain" data-domain="${esc(d.id)}" data-sub="${esc(sd.id)}">Delete</button>
                      </div>
                    </div>
                    <div class="course-rows">
                      ${
                        sd.courses.length === 0
                          ? '<div class="course-row"><span class="muted-text">No courses in this sub-domain.</span></div>'
                          : sd.courses
                              .map(
                                (c) => `
                              <div class="course-row">
                                <div>
                                  <div class="course-name">${esc(c.name)}</div>
                                  <div class="course-summary">${esc(c.summary)}</div>
                                  <div class="pill-row">
                                    ${c.duration ? `<span class="pill dark">${esc(c.duration)}</span>` : ''}
                                    ${c.badge ? `<span class="pill">${esc(c.badge)}</span>` : ''}
                                    ${c.offer ? `<span class="pill">${esc(c.offer)}</span>` : ''}
                                    ${c.isService ? `<span class="pill dark">Design Service</span>` : ''}
                                  </div>
                                </div>
                                <div class="row-actions">
                                  <button class="btn btn-outline btn-sm" data-action="edit-course" data-domain="${esc(d.id)}" data-sub="${esc(sd.id)}" data-course="${esc(c.id)}">Edit</button>
                                  <button class="btn btn-danger btn-sm" data-action="delete-course" data-domain="${esc(d.id)}" data-sub="${esc(sd.id)}" data-course="${esc(c.id)}">Delete</button>
                                </div>
                              </div>
                            `
                              )
                              .join('')
                      }
                    </div>
                  </div>
                `
                  )
                  .join('')
          }
        </div>
      </div>
    `
    )
    .join('');

  container.innerHTML =
    html || '<div class="panel-card"><p class="muted-text">No matching domains or courses.</p></div>';
}

function renderInquiries() {
  $('#inquiries-count').textContent = `${state.inquiries.length} total`;
  const tbody = $('#inquiries-tbody');

  if (state.inquiries.length === 0) {
    tbody.innerHTML =
      '<tr><td colspan="6" class="muted-text">No student enquiries submitted yet.</td></tr>';
    return;
  }

  tbody.innerHTML = state.inquiries
    .map((inq) => {
      const digits = String(inq.phone || '').replace(/\D/g, '');
      const waPhone = digits.length === 10 ? `91${digits}` : digits;
      const waMsg = encodeURIComponent(
        `Hello ${inq.name}, thank you for enquiring about ${inq.course} at SAI Academy.`
      );
      return `
        <tr>
          <td>
            <strong>${esc(inq.id)}</strong><br />
            <span class="muted-text">${new Date(inq.createdAt).toLocaleString()}</span>
          </td>
          <td>
            <strong>${esc(inq.name)}</strong><br />
            <a href="tel:${esc(inq.phone)}">${esc(inq.phone)}</a>
          </td>
          <td>${esc(inq.course)}</td>
          <td>${esc(inq.note || '—')}</td>
          <td>
            <select class="status-select" data-inquiry-status="${esc(inq.id)}">
              <option value="new" ${inq.status === 'new' ? 'selected' : ''}>New</option>
              <option value="contacted" ${inq.status === 'contacted' ? 'selected' : ''}>Contacted</option>
              <option value="enrolled" ${inq.status === 'enrolled' ? 'selected' : ''}>Enrolled</option>
            </select>
          </td>
          <td>
            <div class="row-actions">
              <a class="btn btn-primary btn-sm" href="https://wa.me/${esc(waPhone)}?text=${waMsg}" target="_blank" rel="noopener">WhatsApp</a>
              <button class="btn btn-danger btn-sm" data-delete-inquiry="${esc(inq.id)}">Delete</button>
            </div>
          </td>
        </tr>
      `;
    })
    .join('');
}

function renderReviews() {
  const avg =
    state.reviews.length === 0
      ? 0
      : (
          state.reviews.reduce((sum, r) => sum + Number(r.rating), 0) /
          state.reviews.length
        ).toFixed(1);
  $('#reviews-summary').textContent = `${state.reviews.length} reviews · Average rating ${avg} / 5`;

  const tbody = $('#reviews-tbody');
  if (state.reviews.length === 0) {
    tbody.innerHTML =
      '<tr><td colspan="6" class="muted-text">No reviews yet.</td></tr>';
    return;
  }

  tbody.innerHTML = state.reviews
    .map(
      (r) => `
      <tr>
        <td>${esc(r.postedOn)}</td>
        <td><strong>${esc(r.name)}</strong></td>
        <td>${esc(r.phone || 'Seed review')}</td>
        <td><strong>${'★'.repeat(r.rating)}</strong> (${r.rating}/5)</td>
        <td>${esc(r.comment)}</td>
        <td>
          <button class="btn btn-danger btn-sm" data-delete-review="${esc(r.id)}">Delete</button>
        </td>
      </tr>
    `
    )
    .join('');
}

function renderSettings() {
  const info = state.store?.info;
  if (!info) return;

  $('#set-name').value = info.name || '';
  $('#set-tagline').value = info.tagline || '';
  $('#set-certification').value = info.certification || '';
  $('#set-founded').value = info.foundedYear || '';
  $('#set-founder').value = info.founder || '';
  $('#set-mobile-display').value = info.mobileDisplay || '';
  $('#set-landline-display').value = info.landlineDisplay || '';
  $('#set-addr1').value = info.addressLine1 || '';
  $('#set-addr2').value = info.addressLine2 || '';
  $('#set-district').value = info.districtLine || '';
  $('#set-offers').value = (info.offers || []).join('\n');
  $('#set-about-headline').value = info.about?.headline || '';
  $('#set-views-count').value = info.about?.viewsCount ?? 0;
  $('#set-about-highlights').value = (info.about?.englishHighlights || []).join('\n');
  $('#set-about-en').value = info.about?.englishSummary || '';
  $('#set-about-ta').value = info.about?.tamilSummary || '';

  const c = info.siteContent || {};
  $('#cnt-announcement').value = c.announcementText || '';
  $('#cnt-hero-title').value = c.heroTitle || '';
  $('#cnt-hero-highlight').value = c.heroHighlight || '';
  $('#cnt-hero-subtitle').value = c.heroSubtitle || '';
  $('#cnt-hero-offer-title').value = c.heroOfferTitle || '';
  $('#cnt-hero-offer-sub').value = c.heroOfferSubtitle || '';
  $('#cnt-band-eyebrow').value = c.offerBandEyebrow || '';
  $('#cnt-band-headline').value = c.offerBandHeadline || '';
  $('#cnt-band-subtext').value = c.offerBandSubtext || '';
  $('#cnt-modal-title').value = c.enquiryModalTitle || '';
  $('#cnt-modal-offer').value = c.enquiryModalOffer || '';
  $('#cnt-contact-eyebrow').value = c.contactEyebrow || '';
  $('#cnt-contact-headline').value = c.contactHeadline || '';
  $('#cnt-contact-subtext').value = c.contactSubtext || '';

  $('#schedule-editor').innerHTML = (info.schedule || [])
    .map(
      (row, idx) => `
      <div class="schedule-row" data-sched-idx="${idx}">
        <strong>${esc(row.day)}</strong>
        <input type="text" data-field="open" value="${esc(row.open)}" placeholder="09:00 am" />
        <input type="text" data-field="close" value="${esc(row.close)}" placeholder="09:00 pm" />
        <input type="text" data-field="lunch" value="${esc(row.lunch)}" placeholder="01:00 pm - 02:00 pm" />
        <label class="checkbox-row">
          <input type="checkbox" data-field="isClosed" ${row.isClosed ? 'checked' : ''} />
          Closed
        </label>
      </div>
    `
    )
    .join('');
}

async function loadAllData() {
  const [overview, store, inquiriesRes, reviewsRes] = await Promise.all([
    api('/overview'),
    api('/store'),
    api('/inquiries'),
    api('/reviews'),
  ]);
  state.overview = overview;
  state.store = store;
  state.inquiries = inquiriesRes.inquiries || [];
  state.reviews = reviewsRes.reviews || [];

  renderOverview();
  renderDomains();
  renderInquiries();
  renderReviews();
  renderSettings();
}

function showApp() {
  $('#login-view').classList.add('hidden');
  $('#app-view').classList.remove('hidden');
  $('#admin-user-label').textContent = `Signed in as ${state.username || 'admin'}`;
}

function logout(silent = false) {
  if (state.token && !silent) {
    fetch('/api/v1/admin/logout', {
      method: 'POST',
      headers: { Authorization: `Bearer ${state.token}` },
    }).catch(() => {});
  }
  state.token = '';
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
  $('#app-view').classList.add('hidden');
  $('#login-view').classList.remove('hidden');
}

// Event Listeners
$('#login-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const errEl = $('#login-error');
  errEl.classList.add('hidden');

  try {
    const data = await api('/login', {
      method: 'POST',
      body: JSON.stringify({
        username: $('#login-username').value.trim(),
        password: $('#login-password').value,
      }),
    });
    state.token = data.token;
    state.username = data.username;
    localStorage.setItem(TOKEN_KEY, data.token);
    localStorage.setItem(USER_KEY, data.username);
    $('#login-password').value = '';
    showApp();
    await loadAllData();
    showToast('Welcome to SAI Academy Admin Portal');
  } catch (err) {
    errEl.textContent = err.message;
    errEl.classList.remove('hidden');
  }
});

$('#logout-btn').addEventListener('click', () => logout(false));
$('#refresh-btn').addEventListener('click', async () => {
  try {
    await loadAllData();
    showToast('Data refreshed');
  } catch (err) {
    showToast(err.message, true);
  }
});
$('#modal-close').addEventListener('click', closeModal);
$('#admin-modal').addEventListener('click', (e) => {
  if (e.target.id === 'admin-modal') closeModal();
});

document.querySelectorAll('.nav-btn').forEach((btn) => {
  btn.addEventListener('click', () => switchTab(btn.dataset.tab));
});

document.querySelectorAll('[data-jump]').forEach((btn) => {
  btn.addEventListener('click', () => switchTab(btn.dataset.jump));
});

$('#admin-course-search').addEventListener('input', (e) => {
  state.courseSearch = e.target.value;
  renderDomains();
});

// Add Domain
$('#add-domain-btn').addEventListener('click', () => {
  openModal(
    'Add New Domain',
    `
      <label class="field"><span>Domain Number</span><input name="number" placeholder="10" /></label>
      <label class="field"><span>Domain Name *</span><input name="name" required placeholder="e.g., Data Science & AI" /></label>
      <label class="field"><span>Short Label *</span><input name="shortName" required placeholder="e.g., Data Science" /></label>
      <label class="field"><span>Wing / Institution</span><input name="wing" value="Sun Software College" /></label>
      <label class="field"><span>Tagline</span><input name="tagline" placeholder="Optional short subtitle" /></label>
      <label class="field"><span>Description *</span><textarea name="description" rows="2" required></textarea></label>
      <label class="field"><span>Offer Ribbon (Optional)</span><input name="bannerOffer" placeholder="e.g., Summer Offer Available" /></label>
      <label class="field"><span>Photo Theme</span>
        <select name="imageKey">
          <option value="hero">Classroom</option>
          <option value="safety">Fire &amp; Safety</option>
          <option value="cad">CAD &amp; 3D</option>
          <option value="computer">Computer Lab</option>
          <option value="graphics">Graphics Studio</option>
        </select>
      </label>
      <div class="modal-foot">
        <button type="submit" class="btn btn-primary">Create Domain</button>
      </div>
    `,
    async (fd) => {
      await api('/domains', {
        method: 'POST',
        body: JSON.stringify(Object.fromEntries(fd.entries())),
      });
      await loadAllData();
      showToast('Domain created');
    }
  );
});

// Delegated Domain / Sub-domain / Course actions
$('#domains-container').addEventListener('click', async (e) => {
  const btn = e.target.closest('button[data-action]');
  if (!btn) return;
  const { action, domain: domainId, sub: subId, course: courseId } = btn.dataset;
  const domain = state.store.domains.find((d) => d.id === domainId);
  const sub = domain?.subdomains.find((s) => s.id === subId);
  const course = sub?.courses.find((c) => c.id === courseId);

  try {
    if (action === 'edit-domain' && domain) {
      openModal(
        'Edit Domain',
        `
          <label class="field"><span>Number</span><input name="number" value="${esc(domain.number)}" /></label>
          <label class="field"><span>Name *</span><input name="name" required value="${esc(domain.name)}" /></label>
          <label class="field"><span>Short Label *</span><input name="shortName" required value="${esc(domain.shortName)}" /></label>
          <label class="field"><span>Wing</span><input name="wing" value="${esc(domain.wing)}" /></label>
          <label class="field"><span>Description</span><textarea name="description" rows="2">${esc(domain.description)}</textarea></label>
          <label class="field"><span>Offer Ribbon</span><input name="bannerOffer" value="${esc(domain.bannerOffer || '')}" /></label>
          <label class="field"><span>Photo Theme</span>
            <select name="imageKey">
              ${['hero', 'safety', 'cad', 'computer', 'graphics']
                .map(
                  (k) =>
                    `<option value="${k}" ${domain.imageKey === k ? 'selected' : ''}>${k}</option>`
                )
                .join('')}
            </select>
          </label>
          <div class="modal-foot"><button type="submit" class="btn btn-primary">Save Changes</button></div>
        `,
        async (fd) => {
          await api(`/domains/${encodeURIComponent(domainId)}`, {
            method: 'PUT',
            body: JSON.stringify(Object.fromEntries(fd.entries())),
          });
          await loadAllData();
          showToast('Domain updated');
        }
      );
    } else if (action === 'delete-domain' && domain) {
      if (!confirm(`Delete domain "${domain.name}" and all its sub-domains/courses?`)) return;
      await api(`/domains/${encodeURIComponent(domainId)}`, { method: 'DELETE' });
      await loadAllData();
      showToast('Domain deleted');
    } else if (action === 'add-subdomain' && domain) {
      openModal(
        `Add Sub-domain to ${domain.shortName}`,
        `
          <label class="field"><span>Sub-domain Name *</span><input name="name" required placeholder="e.g., Cloud & DevOps" /></label>
          <label class="field"><span>Description</span><textarea name="description" rows="2"></textarea></label>
          <div class="modal-foot"><button type="submit" class="btn btn-primary">Add Sub-domain</button></div>
        `,
        async (fd) => {
          await api(`/domains/${encodeURIComponent(domainId)}/subdomains`, {
            method: 'POST',
            body: JSON.stringify(Object.fromEntries(fd.entries())),
          });
          await loadAllData();
          showToast('Sub-domain added');
        }
      );
    } else if (action === 'edit-subdomain' && sub) {
      openModal(
        'Edit Sub-domain',
        `
          <label class="field"><span>Sub-domain Name *</span><input name="name" required value="${esc(sub.name)}" /></label>
          <label class="field"><span>Description</span><textarea name="description" rows="2">${esc(sub.description)}</textarea></label>
          <div class="modal-foot"><button type="submit" class="btn btn-primary">Save Changes</button></div>
        `,
        async (fd) => {
          await api(
            `/domains/${encodeURIComponent(domainId)}/subdomains/${encodeURIComponent(subId)}`,
            { method: 'PUT', body: JSON.stringify(Object.fromEntries(fd.entries())) }
          );
          await loadAllData();
          showToast('Sub-domain updated');
        }
      );
    } else if (action === 'delete-subdomain' && sub) {
      if (!confirm(`Delete sub-domain "${sub.name}" and all courses inside it?`)) return;
      await api(
        `/domains/${encodeURIComponent(domainId)}/subdomains/${encodeURIComponent(subId)}`,
        { method: 'DELETE' }
      );
      await loadAllData();
      showToast('Sub-domain deleted');
    } else if (action === 'add-course' && sub) {
      openModal(
        `Add Course to ${sub.name}`,
        `
          <label class="field"><span>Course / Service Name *</span><input name="name" required /></label>
          <label class="field"><span>Summary *</span><textarea name="summary" rows="2" required></textarea></label>
          <div class="form-grid-2">
            <label class="field"><span>Duration</span><input name="duration" placeholder="e.g., 6 Months / 1 Year" /></label>
            <label class="field"><span>Badge</span><input name="badge" placeholder="e.g., Popular" /></label>
          </div>
          <label class="field"><span>Offer Label</span><input name="offer" placeholder="e.g., 35% Off" /></label>
          <label class="checkbox-row"><input name="isService" type="checkbox" /> Mark as Design Studio Service</label>
          <div class="modal-foot"><button type="submit" class="btn btn-primary">Add Course</button></div>
        `,
        async (fd) => {
          const payload = {
            name: fd.get('name'),
            summary: fd.get('summary'),
            duration: fd.get('duration'),
            badge: fd.get('badge'),
            offer: fd.get('offer'),
            isService: fd.get('isService') === 'on',
          };
          await api(
            `/domains/${encodeURIComponent(domainId)}/subdomains/${encodeURIComponent(subId)}/courses`,
            { method: 'POST', body: JSON.stringify(payload) }
          );
          await loadAllData();
          showToast('Course added');
        }
      );
    } else if (action === 'edit-course' && course) {
      openModal(
        'Edit Course / Service',
        `
          <label class="field"><span>Name *</span><input name="name" required value="${esc(course.name)}" /></label>
          <label class="field"><span>Summary *</span><textarea name="summary" rows="2" required>${esc(course.summary)}</textarea></label>
          <div class="form-grid-2">
            <label class="field"><span>Duration</span><input name="duration" value="${esc(course.duration || '')}" /></label>
            <label class="field"><span>Badge</span><input name="badge" value="${esc(course.badge || '')}" /></label>
          </div>
          <label class="field"><span>Offer Label</span><input name="offer" value="${esc(course.offer || '')}" /></label>
          <label class="checkbox-row"><input name="isService" type="checkbox" ${course.isService ? 'checked' : ''} /> Mark as Design Studio Service</label>
          <div class="modal-foot"><button type="submit" class="btn btn-primary">Save Changes</button></div>
        `,
        async (fd) => {
          const payload = {
            name: fd.get('name'),
            summary: fd.get('summary'),
            duration: fd.get('duration'),
            badge: fd.get('badge'),
            offer: fd.get('offer'),
            isService: fd.get('isService') === 'on',
          };
          await api(
            `/domains/${encodeURIComponent(domainId)}/subdomains/${encodeURIComponent(subId)}/courses/${encodeURIComponent(courseId)}`,
            { method: 'PUT', body: JSON.stringify(payload) }
          );
          await loadAllData();
          showToast('Course updated');
        }
      );
    } else if (action === 'delete-course' && course) {
      if (!confirm(`Delete "${course.name}"?`)) return;
      await api(
        `/domains/${encodeURIComponent(domainId)}/subdomains/${encodeURIComponent(subId)}/courses/${encodeURIComponent(courseId)}`,
        { method: 'DELETE' }
      );
      await loadAllData();
      showToast('Course deleted');
    }
  } catch (err) {
    showToast(err.message, true);
  }
});

// Enquiries status & delete
$('#inquiries-tbody').addEventListener('change', async (e) => {
  const select = e.target.closest('select[data-inquiry-status]');
  if (!select) return;
  try {
    await api(`/inquiries/${encodeURIComponent(select.dataset.inquiryStatus)}`, {
      method: 'PATCH',
      body: JSON.stringify({ status: select.value }),
    });
    await loadAllData();
    showToast('Enquiry status updated');
  } catch (err) {
    showToast(err.message, true);
  }
});

$('#inquiries-tbody').addEventListener('click', async (e) => {
  const btn = e.target.closest('button[data-delete-inquiry]');
  if (!btn) return;
  if (!confirm('Delete this enquiry record?')) return;
  try {
    await api(`/inquiries/${encodeURIComponent(btn.dataset.deleteInquiry)}`, {
      method: 'DELETE',
    });
    await loadAllData();
    showToast('Enquiry deleted');
  } catch (err) {
    showToast(err.message, true);
  }
});

// Reviews add & delete
$('#add-review-btn').addEventListener('click', () => {
  openModal(
    'Add Student Review',
    `
      <label class="field"><span>Student Name *</span><input name="name" required /></label>
      <label class="field"><span>Phone Number (Private) *</span><input name="phone" required /></label>
      <label class="field"><span>Rating (1–5) *</span>
        <select name="rating">
          <option value="5">5 Stars</option>
          <option value="4" selected>4 Stars</option>
          <option value="3">3 Stars</option>
          <option value="2">2 Stars</option>
          <option value="1">1 Star</option>
        </select>
      </label>
      <label class="field"><span>Comment *</span><textarea name="comment" rows="3" required></textarea></label>
      <div class="modal-foot"><button type="submit" class="btn btn-primary">Publish Review</button></div>
    `,
    async (fd) => {
      await api('/reviews', {
        method: 'POST',
        body: JSON.stringify({
          name: fd.get('name'),
          phone: fd.get('phone'),
          rating: Number(fd.get('rating')),
          comment: fd.get('comment'),
        }),
      });
      await loadAllData();
      showToast('Review published');
    }
  );
});

$('#reviews-tbody').addEventListener('click', async (e) => {
  const btn = e.target.closest('button[data-delete-review]');
  if (!btn) return;
  if (!confirm('Delete this student review?')) return;
  try {
    await api(`/reviews/${encodeURIComponent(btn.dataset.deleteReview)}`, {
      method: 'DELETE',
    });
    await loadAllData();
    showToast('Review deleted');
  } catch (err) {
    showToast(err.message, true);
  }
});

// Texts & Offers save
$('#content-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  try {
    await api('/academy', {
      method: 'PUT',
      body: JSON.stringify({
        siteContent: {
          announcementText: $('#cnt-announcement').value.trim(),
          heroTitle: $('#cnt-hero-title').value.trim(),
          heroHighlight: $('#cnt-hero-highlight').value.trim(),
          heroSubtitle: $('#cnt-hero-subtitle').value.trim(),
          heroOfferTitle: $('#cnt-hero-offer-title').value.trim(),
          heroOfferSubtitle: $('#cnt-hero-offer-sub').value.trim(),
          offerBandEyebrow: $('#cnt-band-eyebrow').value.trim(),
          offerBandHeadline: $('#cnt-band-headline').value.trim(),
          offerBandSubtext: $('#cnt-band-subtext').value.trim(),
          enquiryModalTitle: $('#cnt-modal-title').value.trim(),
          enquiryModalOffer: $('#cnt-modal-offer').value.trim(),
          contactEyebrow: $('#cnt-contact-eyebrow').value.trim(),
          contactHeadline: $('#cnt-contact-headline').value.trim(),
          contactSubtext: $('#cnt-contact-subtext').value.trim(),
        },
      }),
    });
    await loadAllData();
    showToast('Website texts & offers saved');
  } catch (err) {
    showToast(err.message, true);
  }
});

// Settings save
$('#settings-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  try {
    const schedule = [...document.querySelectorAll('#schedule-editor .schedule-row')].map(
      (row, idx) => ({
        day: state.store.info.schedule[idx].day,
        open: row.querySelector('[data-field="open"]').value.trim(),
        close: row.querySelector('[data-field="close"]').value.trim(),
        lunch: row.querySelector('[data-field="lunch"]').value.trim(),
        isClosed: row.querySelector('[data-field="isClosed"]').checked,
      })
    );

    const offers = $('#set-offers')
      .value.split('\n')
      .map((line) => line.trim())
      .filter(Boolean);

    const englishHighlights = $('#set-about-highlights')
      .value.split('\n')
      .map((line) => line.trim())
      .filter(Boolean);

    await api('/academy', {
      method: 'PUT',
      body: JSON.stringify({
        name: $('#set-name').value.trim(),
        tagline: $('#set-tagline').value.trim(),
        certification: $('#set-certification').value.trim(),
        foundedYear: Number($('#set-founded').value) || 2001,
        founder: $('#set-founder').value.trim(),
        mobileDisplay: $('#set-mobile-display').value.trim(),
        landlineDisplay: $('#set-landline-display').value.trim(),
        addressLine1: $('#set-addr1').value.trim(),
        addressLine2: $('#set-addr2').value.trim(),
        districtLine: $('#set-district').value.trim(),
        offers,
        about: {
          headline: $('#set-about-headline').value.trim(),
          viewsCount: Number($('#set-views-count').value) || 0,
          englishHighlights,
          englishSummary: $('#set-about-en').value.trim(),
          tamilSummary: $('#set-about-ta').value.trim(),
        },
        schedule,
      }),
    });
    await loadAllData();
    showToast('Academy settings saved');
  } catch (err) {
    showToast(err.message, true);
  }
});

// Bootstrap
(async function init() {
  if (!state.token) return;
  try {
    showApp();
    await loadAllData();
  } catch {
    logout(true);
  }
})();

const imageDimensions={"assets/canvas-groups-pitch-progress.webp":[2314,498],"assets/canvas-groups-pitch-status-reactions.webp":[2299,513],"assets/canvas-groups-workspace.webp":[931,995],"assets/coursera.webp":[1100,850],"assets/migraine-environments.webp":[1371,528],"assets/jetblue.webp":[850,1100],"assets/canvas-groups-testing-results.webp":[1186,1372],"assets/smart-nutrition-thumb.webp":[741,378],"assets/wander-mode-hero.webp":[1251,511],"assets/school-lunch.webp":[1100,837],"assets/wander-mode-roadmap.webp":[1501,686],"assets/migraine-concept.webp":[1001,657],"assets/xr-product.webp":[1100,619],"assets/canvas-groups-kanban.webp":[1114,823],"assets/wander-mode-thumb.webp":[781,320],"assets/smart-nutrition-flow.webp":[1351,629],"assets/canvas-groups-value-proposition.webp":[2038,1378],"assets/canvas-groups-affinity-map-overview.webp":[1462,1344],"assets/smart-nutrition-hero.webp":[1101,520],"assets/wander-mode-destination.webp":[1251,569],"assets/canvas-groups-assumption-matrix.webp":[1562,1234],"assets/jetblue-original.png":[468,110],"assets/wander-mode-timed.webp":[1251,569],"assets/jetblue-recommendation.png":[468,76],"assets/blast.webp":[850,1100],"assets/photos/stadium.webp":[640,800],"assets/photos/beach.webp":[640,800],"assets/photos/surf-banner.webp":[2047,392]};
const imageSize=(src)=>{const d=imageDimensions[src];if(!d)return "";const w=Math.min(d[0],280);return `width="${w}" height="${Math.round(w*d[1]/d[0])}"`;};
const grid=document.querySelector('#project-grid');const dialog=document.querySelector('#case-dialog');const content=document.querySelector('#case-content');const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function group(p) {
  return p.slug === 'xr-product' ? 'strategy' : p.slug === 'school-lunch' ? 'design' : 'research';
}

function render(filter = 'all') {
  grid.innerHTML = '';
  PROJECTS.filter(p => filter === 'all' || (p.filters ?? [group(p)]).includes(filter)).forEach(p => {
    const card = document.createElement(p.page ? 'a' : 'button');
    const imageAlt = p.imageAlt ?? `Preview of ${p.name} project documentation`;
    card.className = 'project';
    card.setAttribute('aria-label', 'Read ' + p.name + ' case study');
    card.innerHTML = `
      <div class="thumb ${p.comparison ? 'jet-compare' : p.image ? '' : 'noimage'}">
        ${p.comparison ? p.comparison.map(item=>`<div class="jet-compare-panel"><span>${esc(item.label)}</span><img data-src="${esc(item.image)}" width="${item.width}" height="${item.height}" loading="lazy" decoding="async" alt="${esc(item.alt)}"></div>`).join('') : p.image
          ? `<img loading="lazy" decoding="async" ${p.imageWidth ? `width="${p.imageWidth}" height="${p.imageHeight}"` : imageSize(p.image)} data-src="${esc(p.image)}" alt="${esc(imageAlt)}">`
          : `<div class="graphic">${esc(p.name)}</div>`}
      </div>
      <div class="project-copy">
        <div class="project-top"><h3>${p.slug === 'xr-product' ? 'Migraine<span class="rx-strike">Rx</span>XR' : esc(p.slug === 'canvas-groups' ? 'Canvas LMS: Group Hub Workspace' : p.name)}</h3></div>
        <p class="project-sub"><span>${esc(p.category)}</span><span class="project-meta-divider" aria-hidden="true">/</span><span class="project-year">${esc(p.year)}</span></p>
        <p class="project-summary">${esc(p.lead ?? 'Improving student group collaboration through better progress visibility, communication, and accountability within Canvas.')}</p>
      </div>`;

    if (p.page) {
      card.href = p.page;
    } else {
      card.addEventListener('click', () => openCase(p));
    }
    grid.appendChild(card);
  });
  if (document.getElementById("main").dataset.active === "true") hydrateImages(grid);
}

function openCase(p){content.innerHTML=`<article class="case"><div class="eyebrow">${esc(p.type.toUpperCase())} / ${esc(p.year)}</div><h2 id="case-title">${esc(p.name)}</h2><p class="case-lead">${esc(p.lead)}</p><div class="case-tags">${p.tags.map(t=>`<span>${esc(t)}</span>`).join('')}</div>${p.image?`<img class="case-cover" decoding="async" ${imageSize(p.image)} src="${esc(p.image)}" alt="Document preview for ${esc(p.name)}">`:''}${p.sections ? p.sections.map(section => `<h3>${esc(section.heading)}</h3>${section.paragraphs.map(paragraph=>`<p>${esc(paragraph)}</p>`).join('')}${section.items ? `<ul class="case-detail-list">${section.items.map(item=>`<li>${esc(item)}</li>`).join('')}</ul>` : ''}${section.closing ? `<p>${esc(section.closing)}</p>` : ''}`).join('') : `<h3>Project overview</h3><p>${esc(p.method)}</p><h3>Findings & design direction</h3><p>${esc(p.result)}</p>`}<h3>Explore the work</h3><p>Read the original project material for supporting evidence, process details, and recommendations.</p>${p.previewPdf ? `<a class="source-link" href="${esc(p.previewPdf)}" download="jetblue.pdf">Download updated project report</a>` : `<a class="source-link" href="${esc(p.source)}" target="_blank" rel="noopener">View original project document ↗</a>`}<p class="disclaimer">Academic or concept project. The documented recommendations are not claims of implementation or measured business impact.</p></article>`;dialog.showModal();history.replaceState(null,'','#project-'+p.slug)}document.querySelector('#close-dialog').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});dialog.addEventListener('close',()=>{if(location.hash.startsWith('#project-'))history.replaceState(null,'','#work')});document.querySelectorAll('.filter').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(b=>{b.classList.remove('active');b.setAttribute('aria-pressed','false')});btn.classList.add('active');btn.setAttribute('aria-pressed','true');render(btn.dataset.filter)}));document.querySelector('#year').textContent=new Date().getFullYear();render();if(location.hash.startsWith('#project-')){const p=PROJECTS.find(x=>'#project-'+x.slug===location.hash);if(p?.page)location.replace(p.page);else if(p)openCase(p)}
const sectionLinks=[...document.querySelectorAll('.nav nav a[href^="#"]')];
const sectionTargets=sectionLinks.map(link=>document.querySelector(link.getAttribute('href'))).filter(Boolean);
function highlightSection(){
 if(!document.getElementById("canvas-groups").hidden || !document.getElementById("smart-nutrition").hidden || !document.getElementById("wander-mode").hidden || !document.getElementById("migraine-xr").hidden){ sectionLinks.forEach(link=>{if(link.getAttribute("href")==="#work")link.setAttribute("aria-current","location");else link.removeAttribute("aria-current")}); return; }
 let active=null;
 for(const section of sectionTargets) if(section.getBoundingClientRect().top<=130) active=section.id;
 sectionLinks.forEach(link=>{if(link.getAttribute('href')==='#'+active)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');});
}
window.addEventListener('scroll',highlightSection,{passive:true}); window.addEventListener('resize',highlightSection);highlightSection();

const homeView = document.getElementById('main');
const canvasView = document.getElementById('canvas-groups');
const skipLink = document.querySelector('a.skip');
const homeTitle = document.title;
const smartView=document.getElementById('smart-nutrition');
const wanderView=document.getElementById('wander-mode');
const migraineView=document.getElementById('migraine-xr');
const caseViews=[canvasView,smartView,wanderView,migraineView];
const caseTitles={'canvas-groups':'Canvas LMS: Group Hub Workspace — Kathleen Reuter','smart-nutrition':'Apple Health: Smart Nutrition — Kathleen Reuter','wander-mode':'Google Maps: Wander Mode — Kathleen Reuter','migraine-xr':'MigraineRxXR — Kathleen Reuter'};
function hydrateImages(view){
  view.querySelectorAll('img[data-src]').forEach(img=>{
    img.src=img.dataset.src;
    img.removeAttribute('data-src');
  });
}
function routePortfolio(){
  const id=location.hash.slice(1);
  const target=document.getElementById(id);
  const active=caseViews.find(view=>id===view.id||(target&&view.contains(target)))||homeView;
  const changed=active.hidden;
  [homeView,...caseViews].forEach(view=>{view.hidden=view!==active;view.dataset.active=String(view===active);});
  hydrateImages(active);
  document.title=caseTitles[active.id]||homeTitle;
  if(skipLink)skipLink.href='#'+active.id;
  highlightSection();
  if(changed&&dialog.open)dialog.close();
  if(changed||active!==homeView){
    requestAnimationFrame(()=>{
      if(id===active.id||!id)window.scrollTo({top:0,behavior:'instant'});
      else if(target)target.scrollIntoView({block:'start',behavior:'instant'});
    });
  }
}
window.addEventListener('hashchange',routePortfolio);
routePortfolio();


// The footer artwork is only needed when the footer approaches the viewport.
const footer = document.querySelector('footer.footer');
if (footer) {
  if ('IntersectionObserver' in window) {
    const footerObserver = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        footer.classList.add('footer-near');
        footerObserver.disconnect();
      }
    }, {rootMargin:'300px'});
    footerObserver.observe(footer);
  } else footer.classList.add('footer-near');
}

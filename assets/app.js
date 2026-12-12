(function () {
      const scopeData = {
        design: {
          title: "Playwright Automation & API Validation",
          summary: "Developed and maintained automated test scripts using Playwright suites (JS/TS/Python) with Page Object Models, network interception, and REST/JSON schema & latency SLA verification.",
          points: [
            "Parallelized Playwright suites across JS, TypeScript, and Python with maintainable Page Object Models.",
            "Network interception, mock verification, and deterministic wait strategies to eliminate flaky tests.",
            "REST/JSON schema validation, authentication flows, status code checks, and API latency SLA assertions."
          ]
        },
        execution: {
          title: "Enterprise Search, Crawlers & RAG Pipelines",
          summary: "Comprehensive quality validation across search clusters, large-scale web crawlers, and AI-powered discovery workflows.",
          points: [
            "Apache Solr, Elasticsearch, and OpenSearch indexing, relevance tuning, and query response verification.",
            "Large-scale crawler validation across 15,000+ URLs, custom XPath/CSS extractors, and 15+ QA testbeds.",
            "Hybrid vector/RAG search accuracy checks, analytics dashboard telemetry, and multi-region failover testing."
          ]
        },
        triage: {
          title: "QA Leadership, STLC & Release Sign-Off",
          summary: "Hands-on QA governance guiding teams from test strategy and edge-case design through production release readiness.",
          points: [
            "Mentoring 8+ QA engineers, establishing test-case review standards, and aligning sprint quality gates.",
            "Leading structured defect triage, root-cause analysis, and ~20 rapid hotfix verifications without regression slips.",
            "Owning release go/no-go sign-offs across 90+ releases and 22+ enterprise product tracks."
          ]
        },
        "web-forms": {
          title: "Web Crawler & 15,000-URL Benchmark",
          summary: "Scalability, parsing accuracy, and throughput validation for high-volume web ingestion pipelines.",
          points: [
            "Validated crawler behavior across 15,000+ URLs and 292 edge-case test fixtures.",
            "Verified XPath/CSS extraction rules, pagination, sitemaps, redirects, and malformed markup handling.",
            "Monitored crawl throughput, error recovery, and index consistency under sustained load."
          ]
        },
        ecommerce: {
          title: "AI / RAG Search & Analytics SLAs",
          summary: "Functional and performance assurance for intelligent search experiences and real-time usage analytics.",
          points: [
            "Validated AI/RAG answer grounding, query expansion, faceting, and zero-result fallback behaviors.",
            "Verified analytics event capture, aggregation accuracy, and dashboard query response SLAs.",
            "Tested multi-environment deployments across AWS, Azure, and GCP."
          ]
        },
        dashboards: {
          title: "Multi-Tenant RBAC, CORS & Security",
          summary: "Tenant isolation, access control, and cross-origin security validation for multi-tenant SaaS consoles.",
          points: [
            "Verified role-based access control (RBAC) boundaries and tenant data isolation across workspaces.",
            "Validated CORS policies, token/session handling, and unauthorized access rejection on APIs.",
            "Checked administrative dashboards for permission enforcement and auditability."
          ]
        },
        responsive: {
          title: "23-App Cluster Downgrade & Multi-Region DR",
          summary: "High-availability, zero-downtime upgrade/downgrade, and disaster recovery validation on distributed search infrastructure.",
          points: [
            "Validated zero-downtime cluster downgrade and upgrade workflows across 23 applications.",
            "Tested multi-region disaster recovery (DR) failover, replication health, and client recovery.",
            "Ensured service continuity and post-failover data integrity across cloud regions."
          ]
        }
      };

      const progressBar = document.getElementById("scroll-progress");
      function updateScrollProgress() {
        if (!progressBar) return;
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
        progressBar.style.width = pct + "%";
      }
      window.addEventListener("scroll", updateScrollProgress, { passive: true });
      updateScrollProgress();

      const modal = document.getElementById("scope-modal");
      const modalTitle = document.getElementById("modal-title");
      const modalSummary = document.getElementById("modal-summary");
      const modalPoints = document.getElementById("modal-points");
      const closeModalBtn = document.getElementById("close-modal-btn");
      const modalReqBtn = document.getElementById("modal-req-btn");

      const caseData = {
        "ecommerce-checkout": {
          kicker: "DOMAIN VERIFICATION · E-COMMERCE & CHECKOUT",
          title: "E-Commerce & Checkout",
          summary: "Verified cart mutations, coupon eligibility rules, checkout forms, and order confirmation flows against boundary and negative conditions.",
          subhead: "MANUAL TEST SCENARIOS & CHECKS",
          points: [
            "Verified quantity increments, item removals, stock limits, and tax/subtotal recalculations.",
            "Tested valid, expired, and ineligible promo codes plus browser back/refresh during checkout.",
            "Checked required field validation and error message clarity across address and payment steps."
          ],
          defectLabel: "DEFECT & SIGN-OFF NOTE",
          defectText: "Caught promo discount not re-calculating after changing cart quantity right after applying a promo code; documented steps and verified fix during regression."
        },
        "saas-portals": {
          kicker: "DOMAIN VERIFICATION · SAAS & ADMIN PORTALS",
          title: "SaaS & Admin Portals",
          summary: "Validated role-based access controls, multi-filter data tables, sorting/pagination states, and regression stability across admin workflows.",
          subhead: "MANUAL TEST SCENARIOS & CHECKS",
          points: [
            "Verified role-based access rules and restricted action states across user accounts.",
            "Tested multi-filter combinations, empty states, sorting, and pagination edge cases.",
            "Checked DevTools console/network responses for unexpected 4xx/5xx errors during workflows."
          ],
          defectLabel: "DEFECT & SIGN-OFF NOTE",
          defectText: "Identified stale filter state when switching pagination pages; verified fix after developer patch and re-tested full regression suite."
        },
        "responsive-web": {
          kicker: "DOMAIN VERIFICATION · RESPONSIVE WEB & MOBILE",
          title: "Responsive Web & Mobile",
          summary: "Audited layout responsiveness, mobile navigation drawers, touch targets, and interactive UI states across desktop and mobile viewports.",
          subhead: "MANUAL TEST SCENARIOS & CHECKS",
          points: [
            "Validated layouts, sticky navigation, modals, and buttons across desktop and mobile viewports.",
            "Checked text wrapping, overflow prevention, and interactive focus/hover states.",
            "Verified visual consistency and clean print layout behavior."
          ],
          defectLabel: "DEFECT & SIGN-OFF NOTE",
          defectText: "Caught horizontal clipping on narrow mobile viewports inside multi-column cards; confirmed fix across breakpoints."
        },
        "api-devtools": {
          kicker: "DOMAIN VERIFICATION · API & DEVTOOLS SANITY",
          title: "API & DevTools Sanity",
          summary: "Inspected HTTP status codes, JSON/REST response payloads, form error handling, and browser console/network logs during end-to-end flows.",
          subhead: "MANUAL TEST SCENARIOS & CHECKS",
          points: [
            "Verified HTTP status codes and response payloads across create, read, update, and delete actions.",
            "Tested invalid inputs, missing required fields, and error state recovery.",
            "Audited browser console warnings/errors and network request timings."
          ],
          defectLabel: "DEFECT & SIGN-OFF NOTE",
          defectText: "Flagged unhandled validation payload on empty submit; verified clear inline error feedback after fix."
        },
        "checkout-rtm": {
          kicker: "TEST CASE DESIGN & RTM · E-COMMERCE",
          title: "Checkout, Cart & Promo Rule Verification",
          summary: "Mapped requirements to RTM rows and executed boundary, negative, and positive test cases across cart quantity updates, promo eligibility, and validation errors.",
          subhead: "MANUAL TEST SCENARIOS & CHECKS",
          points: [
            "Verified quantity increments, item removals, stock limits, and tax/subtotal recalculations.",
            "Tested valid, expired, and ineligible promo codes plus browser back/refresh during checkout.",
            "Checked required field validation and error message clarity across address and payment steps."
          ],
          defectLabel: "DEFECT & SIGN-OFF NOTE",
          defectText: "Caught promo discount not re-calculating after changing cart quantity right after applying a promo code; documented steps and verified fix during regression."
        },
        "regression-exploratory": {
          kicker: "EXPLORATORY & REGRESSION TESTING · WEB APP",
          title: "Regression Checklist & Exploratory Edge Audit",
          summary: "Combined structured regression checklists with exploratory sessions across search, filtering, pagination, role permissions, and API responses.",
          subhead: "MANUAL TEST SCENARIOS & CHECKS",
          points: [
            "Verified role-based access rules and restricted action states across user accounts.",
            "Tested multi-filter combinations, empty states, sorting, and pagination edge cases.",
            "Checked DevTools console/network responses for unexpected 4xx/5xx errors during workflows."
          ],
          defectLabel: "DEFECT & SIGN-OFF NOTE",
          defectText: "Identified stale filter state when switching pagination pages; verified fix after developer patch and re-tested full regression suite."
        },
        "defect-triage-signoff": {
          kicker: "DEFECT TRIAGE & RELEASE SIGN-OFF · CROSS-BROWSER",
          title: "Defect Reproduction & Pre-Release Sign-Off",
          summary: "Standardized bug reports with exact reproduction steps, environment details, and visual evidence so developers could reproduce and resolve issues quickly.",
          subhead: "MANUAL TEST SCENARIOS & CHECKS",
          points: [
            "Validated layouts, sticky navigation, modals, and buttons across desktop and mobile viewports.",
            "Verified every resolved Jira defect and ran targeted regression on impacted flows.",
            "Delivered clear pass/fail and open-defect sign-off notes prior to production release."
          ],
          defectLabel: "DEFECT & SIGN-OFF NOTE",
          defectText: "Caught layout spacing and modal focus/close behavior by attaching exact repo steps, viewport sizes, and screenshots on every ticket."
        }
      };

      const modalKicker = document.getElementById("modal-kicker");
      const modalSubhead = document.getElementById("modal-subhead");
      const modalDefectBox = document.getElementById("modal-defect-box");
      const modalDefectLabel = document.getElementById("modal-defect-label");
      const modalDefectText = document.getElementById("modal-defect-text");
      const closeModalSecondaryBtn = document.getElementById("modal-close-secondary-btn");
      const workflowsPdfBtn = document.getElementById("workflows-pdf-btn");

      function openCaseModal(key) {
        const item = caseData[key];
        if (!item || !modal || !modalTitle || !modalSummary || !modalPoints) return;
        if (modalKicker) modalKicker.textContent = item.kicker;
        modalTitle.textContent = item.title;
        modalSummary.textContent = item.summary;
        if (modalSubhead) {
          modalSubhead.textContent = item.subhead;
          modalSubhead.hidden = false;
        }
        modalPoints.innerHTML = "";
        item.points.forEach((pt) => {
          const li = document.createElement("li");
          li.textContent = pt;
          modalPoints.appendChild(li);
        });
        if (modalDefectBox && modalDefectLabel && modalDefectText) {
          modalDefectLabel.textContent = item.defectLabel;
          modalDefectText.textContent = item.defectText;
          modalDefectBox.hidden = false;
        }
        showScopeModalElement();
        if (closeModalBtn) closeModalBtn.focus();
      }

      function openScopeModal(key) {
        const item = scopeData[key] || scopeData.design;
        if (!modal || !modalTitle || !modalSummary || !modalPoints) return;
        if (modalKicker) modalKicker.textContent = "SHUBHAM SHARMA · QA SCOPE";
        if (modalSubhead) modalSubhead.hidden = true;
        if (modalDefectBox) modalDefectBox.hidden = true;
        modalTitle.textContent = item.title;
        modalSummary.textContent = item.summary;
        modalPoints.innerHTML = "";
        item.points.forEach((pt) => {
          const li = document.createElement("li");
          li.textContent = pt;
          modalPoints.appendChild(li);
        });
        showScopeModalElement();
        if (closeModalBtn) closeModalBtn.focus();
      }


      window.openCaseModal = openCaseModal;
      window.openScopeModal = openScopeModal;
      window.closeScopeModal = closeScopeModal;

      function triggerCardFromEvent(e) {
        if (!e || !e.target) return false;
        if (e.target.closest("a") || e.target.closest("#scope-modal")) return false;
        const caseEl = e.target.closest("[data-case-key]");
        if (caseEl) {
          e.preventDefault();
          openCaseModal(caseEl.getAttribute("data-case-key"));
          return true;
        }
        const scopeEl = e.target.closest("[data-scope-key]");
        if (scopeEl) {
          e.preventDefault();
          openScopeModal(scopeEl.getAttribute("data-scope-key"));
          return true;
        }
        return false;
      }

      function showScopeModalElement() {
        if (!modal) return;
        modal.removeAttribute("hidden");
        modal.hidden = false;
        modal.style.display = "grid";
        modal.style.zIndex = "9999";
        modal.setAttribute("aria-hidden", "false");
      }

      function hideScopeModalElement() {
        if (!modal) return;
        modal.hidden = true;
        modal.setAttribute("hidden", "");
        modal.style.display = "none";
        modal.setAttribute("aria-hidden", "true");
      }

      function closeScopeModal() {
        if (!modal) return;
        hideScopeModalElement();
      }

      function handleCardClick(e) {
        if (!e || !e.target) return;
        if (e.target.closest("a") || e.target.closest("#scope-modal")) return;

        const caseEl = e.target.closest("[data-case-key]");
        if (caseEl) {
          const key = caseEl.getAttribute("data-case-key");
          if (key) {
            e.preventDefault();
            openCaseModal(key);
          }
          return;
        }

        const scopeEl = e.target.closest("[data-scope-key]");
        if (scopeEl) {
          const key = scopeEl.getAttribute("data-scope-key");
          if (key) {
            e.preventDefault();
            openScopeModal(key);
          }
        }
      }

      document.addEventListener("click", handleCardClick);

      if (closeModalSecondaryBtn) closeModalSecondaryBtn.addEventListener("click", closeScopeModal);
      if (closeModalBtn) closeModalBtn.addEventListener("click", closeScopeModal);
      if (modalReqBtn) modalReqBtn.addEventListener("click", closeScopeModal);
      if (modal) {
        modal.addEventListener("click", (e) => {
          if (e.target === modal) closeScopeModal();
        });
      }
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && modal && !modal.hidden) closeScopeModal();
      });

      const form = document.getElementById("requirement-form");
      const statusEl = document.getElementById("form-status");
      const directMailtoLink = document.getElementById("direct-mailto-link");
      const sendReqBtn = document.getElementById("send-req-btn");
      const RECIPIENT_EMAIL = "kaushiksharma30@gmail.com";

      function getFormValues() {
        const name = (document.getElementById("sender-name")?.value || "").trim();
        const email = (document.getElementById("sender-email")?.value || "").trim();
        const reqType = (
          document.getElementById("req-scope")?.value ||
          document.getElementById("req-type")?.value ||
          ""
        ).trim();
        const timeline = (document.getElementById("req-timeline")?.value || "").trim();
        const details = (document.getElementById("req-details")?.value || "").trim();
        return { name, email, reqType, timeline, details };
      }

      function buildMailtoHref() {
        const { name, email, reqType, timeline, details } = getFormValues();
        const subject = encodeURIComponent(
          `QA Requirement: ${reqType}${timeline ? " — " + timeline : ""}${name ? " — " + name : ""}`
        );
        const body = encodeURIComponent(
          `Name: ${name || "(Not provided)"}\nEmail: ${email || "(Not provided)"}\nRequirement Type: ${reqType || "(Not provided)"}\nTimeline: ${timeline || "(Not provided)"}\n\nDetails:\n${details || "(Not provided)"}`
        );
        return `mailto:${RECIPIENT_EMAIL}?subject=${subject}&body=${body}`;
      }

      if (directMailtoLink) {
        directMailtoLink.addEventListener("click", (e) => {
          e.preventDefault();
          const href = buildMailtoHref();
          directMailtoLink.setAttribute("href", href);
          window.location.href = href;
        });
      }

      if (form && statusEl) {
        form.addEventListener("submit", async (e) => {
          e.preventDefault();
          const { name, email, reqType, timeline, details } = getFormValues();

          if (!name || !email || !details) {
            statusEl.style.color = "#b91c1c";
            statusEl.textContent = "Please fill in Your Name, Your Email, and Your Requirement / Project Details.";
            return;
          }

          if (sendReqBtn) {
            sendReqBtn.disabled = true;
            sendReqBtn.textContent = "Sending...";
          }
          statusEl.style.color = "#0f766e";
          statusEl.textContent = "Sending your requirement directly to kaushiksharma30@gmail.com...";

          try {
            const response = await fetch(`https://formsubmit.co/ajax/${RECIPIENT_EMAIL}`, {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
              },
              body: JSON.stringify({
                _subject: `New Requirement from ${name} (${reqType || "QA"})`,
                name: name,
                email: email,
                requirement_scope: reqType || "(Not provided)",
                timeline: timeline || "(Not provided)",
                project_details: details,
                _template: "table"
              })
            });

            const data = await response.json().catch(() => ({}));
            if (!response.ok || data.success === "false" || data.success === false) {
              throw new Error(data.message || `HTTP ${response.status}`);
            }

            statusEl.style.color = "#0f766e";
            statusEl.textContent = "Mail sent successfully to Shubham Sharma with all your filled details!";
            form.reset();
          } catch (err) {
            console.error("Direct requirement send failed:", err);
            statusEl.style.color = "#b91c1c";
            statusEl.textContent = "Direct send mein error aaya (" + err.message + "). Alternatively, you can click \"Open Mail App\" to send an email.";
          } finally {
            if (sendReqBtn) {
              sendReqBtn.disabled = false;
              sendReqBtn.textContent = "Send Requirement";
            }
          }
        });
      }

      ["download-resume-btn", "hero-resume-btn", "footer-resume-btn", "workflows-pdf-btn", "form-resume-btn"].forEach((id) => {
        const link = document.getElementById(id);
        if (!link) return;

        link.addEventListener("click", async (e) => {
          const href = link.getAttribute("href");
          if (!href || href === "#") return;

          e.preventDefault();
          try {
            const res = await fetch(href);
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            const blob = await res.blob();
            const blobUrl = URL.createObjectURL(blob);
            const tempA = document.createElement("a");
            tempA.href = blobUrl;
            tempA.download = link.getAttribute("download") || "Shubham_Sharma_Resume_Updated.pdf";
            document.body.appendChild(tempA);
            tempA.click();
            tempA.remove();
            URL.revokeObjectURL(blobUrl);
          } catch (err) {
            console.error("Resume PDF download failed:", err);
            window.open(href, "_blank", "noopener");
          }
        });
      });
    })();


/* Featured QA Projects - independent Split Dashboard controller. */
(function () {
  const section = document.getElementById('projects');
  if (!section) return;
  const buttons = Array.from(section.querySelectorAll('.fp-pill'));
  const panels = buttons.map(b => document.getElementById(b.getAttribute('aria-controls')));
  const empty = section.querySelector('.fp-empty');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const mobile = matchMedia('(max-width:700px)');
  let active = 0, animations = [];
  const ease = 'cubic-bezier(.2,.75,.25,1)';
  function play(el, frames, options) {
    if (reduced.matches || !el.animate) return;
    const a = el.animate(frames, options); animations.push(a); return a;
  }
  function cancel() { animations.forEach(a => a.cancel()); animations = []; }
  function settle() {
    buttons.forEach((b,i) => b.setAttribute('aria-expanded',String(i===active)));
    panels.forEach((p,i) => { p.hidden = i!==active; p.inert = i!==active; });
    empty.hidden = active>=0;
  }
  function select(i) {
    cancel(); settle();
    const old=active; active = i===active ? -1 : i;
    if (active<0 && mobile.matches && !reduced.matches) {
      buttons[old].setAttribute('aria-expanded','false');
      const p=panels[old]; p.inert=true;
      const a=play(p,[{height:p.offsetHeight+'px',opacity:1},{height:'0px',opacity:0}],{duration:230,easing:ease});
      if(a) { a.onfinish=()=>{if(active<0)settle();}; return; }
    }
    settle();
    if(active<0) { if(!mobile.matches)play(empty,[{opacity:0},{opacity:1}],{duration:200});return; }
    const panel=panels[active];
    const frames=mobile.matches ? [{height:'0px',opacity:0},{height:panel.scrollHeight+'px',opacity:1}] : [{opacity:0,transform:'translateX(14px)'},{opacity:1,transform:'translateX(0)'}];
    play(panel,frames,{duration:330,easing:ease});
    panel.querySelectorAll('.fp-panel-inner > *').forEach((el,j)=>play(el,[{opacity:0,transform:'translateY(7px)'},{opacity:1,transform:'translateY(0)'}],{duration:280,delay:55+j*32,easing:ease,fill:'backwards'}));
  }
  buttons.forEach((b,i)=>b.addEventListener('click',()=>select(i)));
  section.addEventListener('keydown',e=>{if(e.key==='Escape'&&active>=0){const i=active;select(i);buttons[i].focus();}});
  mobile.addEventListener('change',()=>{cancel();settle();});
  reduced.addEventListener('change',()=>{cancel();settle();});
  settle();
  if('IntersectionObserver' in window&&!reduced.matches){
    const observer=new IntersectionObserver(entries=>{if(!entries.some(e=>e.isIntersecting))return;observer.disconnect();buttons.forEach((b,i)=>{if(!reduced.matches)b.animate([{opacity:0,transform:'translateX(-12px)'},{opacity:1,transform:'translateX(0)'}],{duration:330,delay:i*55,easing:ease,fill:'backwards'});});},{threshold:.15});
    observer.observe(section.querySelector('.fp-grid'));
  }
})();

/* Global page views: one hit per document, read-only live polling. */
(function () {
  const root = document.getElementById('page-view-counter');
  if (!root || root.dataset.initialized) return;
  root.dataset.initialized = 'true';
  const valueEl = document.getElementById('pvc-value');
  const statusEl = document.getElementById('pvc-status');
  const announcement = document.getElementById('pvc-announcement');
  const demoButton = document.getElementById('pvc-demo');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const format = new Intl.NumberFormat('en-US');
  let latest = null, rolls = [];
  // Odometer-style reels: roll only changed digit columns, with carry at 9 -> 0.
  function finishRolls() {
    rolls.forEach(a => a.cancel());
    rolls = [];
    if (latest !== null) valueEl.textContent = format.format(latest);
  }
  function display(value) {
    if (!Number.isSafeInteger(value) || value < 0 || value === latest) return;
    const previous = latest === null ? 0 : latest;
    finishRolls();
    latest = value;
    announcement.textContent = 'Total page views: ' + format.format(value);
    if (reduced.matches || !valueEl.animate || previous === value) {
      valueEl.textContent = format.format(value);
      return;
    }
    const target = format.format(value);
    const oldDigits = String(previous).padStart(String(value).length, '0');
    const countDigits = String(value).length;
    const fragment = document.createDocumentFragment();
    const moving = [];
    let index = 0;
    for (const char of target) {
      if (char === ',') {
        const sep = document.createElement('span');
        sep.className = 'pvc-separator'; sep.textContent = char; fragment.append(sep);
        continue;
      }
      const place = countDigits - 1 - index;
      const from = Number(oldDigits[oldDigits.length - countDigits + index++]);
      const to = Number(char);
      const direction = value >= previous ? 1 : -1;
      const steps = (direction * (to - from) + 10) % 10;
      const cell = document.createElement('span'); cell.className = 'pvc-digit';
      if (steps === 0) { cell.textContent = char; fragment.append(cell); continue; }
      const reel = document.createElement('span'); reel.className = 'pvc-reel';
      for (let step = 0; step <= steps; step++) {
        const digit = document.createElement('span');
        digit.textContent = String((from + direction * step + 100) % 10);
        reel.append(digit);
      }
      if (direction < 0) { Array.from(reel.children).reverse().forEach(digit => reel.append(digit)); }
      cell.append(reel); fragment.append(cell);
      moving.push({reel, steps, direction, delay:Math.min(place * 45, 225)});
    }
    valueEl.replaceChildren(fragment);
    for (const {reel, steps, direction, delay} of moving) {
      const distance = steps * 1.2;
      const animation = reel.animate([
        {transform: 'translateY(' + (direction > 0 ? 0 : -distance) + 'em)'},
        {transform: 'translateY(' + (direction > 0 ? -distance : 0) + 'em)'}
      ], {duration: 520 + steps * 24, delay, easing:'cubic-bezier(.18,.72,.24,1)', fill:'both'});
      rolls.push(animation);
    }
    const current = rolls;
    Promise.allSettled(current.map(a => a.finished)).then(() => {
      if (rolls !== current) return;
      finishRolls();
    });
  }
  reduced.addEventListener('change', () => { if (reduced.matches) finishRolls(); });
  // Downloaded standalone preview and file:// copies never touch the live counter.
  if (root.dataset.preview === 'true' || !/^https?:$/.test(location.protocol)) {
    const key = 'qa-portfolio-pageviews-demo-v1';
    let simulated = 0;
    function readDemo() { try { const n = Number(localStorage.getItem(key)); return Number.isSafeInteger(n) && n >= 0 ? n : simulated; } catch (_) { return simulated; } }
    function demoHit() { simulated = Math.max(simulated, readDemo()) + 1; try { localStorage.setItem(key, String(simulated)); } catch (_) {} display(simulated); }
    statusEl.textContent = 'Preview only - simulated count';
    demoButton.hidden = false;
    demoButton.addEventListener('click', demoHit);
    window.addEventListener('storage', e => { if (e.key === key) { simulated = readDemo(); display(simulated); } });
    demoHit();
    return;
  }
  const base = 'https://abacus.jasoncameron.dev';
  const counter = 'shubham-automationtester.github.io/portfolio-pageviews-v1';
  const intervalMs = 10000;
  let busy = false, timer = 0;
  async function request(action) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);
    try {
      const response = await fetch(base + '/' + action + '/' + counter, { cache:'no-store', credentials:'omit', signal:controller.signal, referrerPolicy:'no-referrer' });
      if (!response.ok) throw new Error('HTTP ' + response.status);
      const data = await response.json();
      if (!Number.isSafeInteger(data.value) || data.value < 0) throw new Error('Invalid counter response');
      return data.value;
    } finally { clearTimeout(timeout); }
  }
  async function sync(action) {
    if (busy) return;
    busy = true;
    try {
      display(await request(action));
      statusEl.textContent = 'Live - updates every 10s';
    } catch (_) {
      statusEl.textContent = latest === null ? 'Temporarily unavailable' : 'Last known count - reconnecting';
    } finally { busy = false; }
  }
  function stop() { clearInterval(timer); timer = 0; }
  function start() { if (!timer && !document.hidden) timer = setInterval(() => sync('get'), intervalMs); }
  // Never retry a hit: a failed response could still have incremented the remote value.
  sync('hit').finally(start);
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); else { sync('get'); start(); } });
  window.addEventListener('pagehide', stop);
  window.addEventListener('pageshow', e => { if (e.persisted) { sync('get'); start(); } });
})();



(function(){
const button=document.getElementById('goo-toggle'),panel=document.getElementById('goo-nav');
if(!button||!panel)return;
const mq=matchMedia('(max-width:900px)'), reduced=matchMedia('(prefers-reduced-motion:reduce)');
const links=[...panel.querySelectorAll('.goo-link')],slots=[...panel.querySelectorAll('.goo-slot')];
function measure(){
 if(!mq.matches)return;
 const origin=links[0];
 slots.forEach((slot,i)=>{
 const dx=origin.offsetLeft-links[i].offsetLeft;
 const dy=origin.offsetTop-links[i].offsetTop;
 [slot,links[i]].forEach(e=>{e.style.setProperty('--dx',dx+'px');e.style.setProperty('--dy',dy+'px')});
 });
}
function setOpen(open,focus=false){
 if(open){measure();panel.inert=false}else{if(focus||panel.contains(document.activeElement))button.focus({preventScroll:true});panel.inert=true}
 panel.classList.toggle('is-open',open);
 button.setAttribute('aria-expanded',String(open));button.setAttribute('aria-label',open?'Close navigation':'Open navigation');
}
button.addEventListener('click',()=>setOpen(button.getAttribute('aria-expanded')!=='true'));
document.addEventListener('pointerdown',e=>{if(!panel.contains(e.target)&&!button.contains(e.target)&&button.getAttribute('aria-expanded')==='true')setOpen(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&button.getAttribute('aria-expanded')==='true'){e.preventDefault();setOpen(false,true)}});
links.forEach(link=>link.addEventListener('click',e=>{
 const target=document.getElementById(link.hash.slice(1));if(!target)return;
 e.preventDefault();setOpen(false);
 const header=document.querySelector('.site-header');
 const y=target.getBoundingClientRect().top+window.scrollY-72;
 try { history.replaceState(null,'',link.hash); } catch (_) {}
 if(!target.hasAttribute('tabindex'))target.setAttribute('tabindex','-1');
 target.focus({preventScroll:true});
 window.scrollTo({top:Math.max(0,y),behavior:reduced.matches?'instant':'smooth'});
}));
mq.addEventListener('change',()=>{if(!mq.matches)setOpen(false);else measure()});
window.addEventListener('resize',measure);
measure();
})();



(function(){
 const header=document.querySelector('.site-header'), nav=header.querySelector('.nav-pill');
 const button=document.getElementById('goo-toggle'), panel=document.getElementById('goo-nav');
 const float=document.getElementById('mobile-nav-float'), arrow=document.getElementById('back-to-top-arrow');
 const footer=document.querySelector('.site-footer'), top=document.getElementById('top');
 const mobile=matchMedia('(max-width:900px)'), reduced=matchMedia('(prefers-reduced-motion:reduce)');
 const placeholder=document.createElement('span');placeholder.className='goo-placeholder';placeholder.hidden=true;placeholder.setAttribute('aria-hidden','true');
 button.before(placeholder);
 let floating=false,frame=0;
 function move(toFloat){
  if(toFloat===floating)return;
  const focused=document.activeElement, keepFocus=focused===button||panel.contains(focused);
  floating=toFloat;
  if(toFloat){placeholder.hidden=false;float.classList.add('is-floating');float.append(button,panel);}
  else{placeholder.after(button);nav.append(panel);placeholder.hidden=true;float.classList.remove('is-floating');}
  if(keepFocus)focused.focus({preventScroll:true});
 }
 function update(){
  frame=0;
  const h=header.getBoundingClientRect();
  // Move as soon as the original toggle is about to leave the visible top edge.
  const anchor=placeholder.hidden?button:placeholder;
  const threshold=anchor.getBoundingClientRect().top<10;
  move(mobile.matches && threshold);
  const f=footer.getBoundingClientRect(), vh=window.innerHeight;
  const atEnd=window.scrollY>0 && f.top<vh-1 && f.bottom>0;
  const bottom=Math.min(Math.max(16,vh-f.top+12),Math.max(16,vh-64));
  arrow.style.setProperty('--arrow-bottom',bottom+'px');
  arrow.classList.toggle('is-visible',atEnd);arrow.inert=!atEnd;
  arrow.setAttribute('aria-hidden',String(!atEnd));
 }
 function schedule(){if(!frame)frame=requestAnimationFrame(update);}
 window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);mobile.addEventListener('change',schedule);
 if('ResizeObserver' in window){const ro=new ResizeObserver(schedule);ro.observe(header);ro.observe(footer);}
 arrow.addEventListener('click',()=>{
  const target=document.querySelector('.hero-title');
  if(target){target.setAttribute('tabindex','-1');target.focus({preventScroll:true});}
  try{history.replaceState(null,'',location.pathname+location.search+'#top');}catch(_){}
  window.scrollTo({top:0,behavior:reduced.matches?'instant':'smooth'});
 });
 update();
})();


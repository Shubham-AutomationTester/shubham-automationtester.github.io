(function () {
      const scopeData = {
        design: {
          title: "Playwright Automation & API Validation",
          summary: "End-to-end UI and API test architecture engineered for reliability, parallel execution, and rapid CI/CD release verification.",
          points: [
            "Developed and maintained automated test scripts using Playwright suites (JS/TS/Python) with Page Object Models, network interception, and REST/JSON schema & latency SLA verification.",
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
            statusEl.textContent = "Mail sent successfully to kaushiksharma30@gmail.com with all your filled details! (First time par Gmail mein FormSubmit activation mail aayega to use confirm kar lein.)";
            form.reset();
          } catch (err) {
            console.error("Direct requirement send failed:", err);
            statusEl.style.color = "#b91c1c";
            statusEl.textContent = "Direct send mein error aaya (" + err.message + "). Aap 'Open Mail App' par click karke bhi mail bhej sakte hain.";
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

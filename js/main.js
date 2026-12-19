/**
 * Muhammad Maaz — Portfolio Interactive Scripts
 * Vanilla JavaScript (Zero external dependencies)
 */

document.addEventListener('DOMContentLoaded', () => {
    initAboutHighlights();
    initReadMore();
    initSkills();
    initProjects();
    initEducation();
    initNavbar();
    initContactForm();
    initCopyEmail();
    initCvModal();
    initBackToTop();
    initDynamicYear();
    initScrollReveal();
});

/* ==========================================================================
   1. ABOUT HIGHLIGHTS & READ MORE TOGGLE
   ========================================================================== */
function getHighlightIcon(iconName) {
    const icons = {
        code: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
        server: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/></svg>`,
        database: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>`,
        sparkles: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3z"/></svg>`
    };
    return icons[iconName] || icons.code;
}

function initAboutHighlights() {
    const container = document.getElementById('aboutHighlights');
    if (!container || !portfolioData?.about?.highlights) return;

    container.innerHTML = portfolioData.about.highlights.map(item => `
        <article class="highlight-card">
            <span class="highlight-icon">${getHighlightIcon(item.icon)}</span>
            <div>
                <h3>${item.title}</h3>
                <p>${item.text}</p>
            </div>
        </article>
    `).join('');
}

function initReadMore() {
    const btn = document.getElementById('readMoreBtn');
    const content = document.getElementById('aboutExpandedContent');
    if (!btn || !content) return;

    btn.addEventListener('click', () => {
        const isExpanded = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', String(!isExpanded));
        content.hidden = isExpanded;
        btn.querySelector('span').textContent = isExpanded ? 'Read More' : 'Read Less';
    });
}

/* ==========================================================================
   2. SKILLS & TECHNOLOGIES GRID
   ========================================================================== */
function initSkills() {
    const skillsGrid = document.getElementById('skillsGrid');
    const filterButtons = document.querySelectorAll('.filter-btn');
    if (!skillsGrid || !portfolioData?.technologies) return;

    function renderSkills(filterCategory = 'all') {
        const filtered = filterCategory === 'all'
            ? portfolioData.technologies
            : portfolioData.technologies.filter(item => item.category === filterCategory);

        skillsGrid.innerHTML = filtered.map((tech, index) => `
            <article class="skill-card reveal-up" style="transition-delay: ${(index % 4) * 0.06}s;">
                <div class="skill-card-header">
                    <div class="skill-icon-box">${tech.svg}</div>
                    <div>
                        <h3 class="skill-name">${tech.name}</h3>
                        <span class="skill-category">${tech.categoryLabel}</span>
                    </div>
                </div>
                <p class="skill-desc">${tech.role}</p>
            </article>
        `).join('');

        observeRevealElements();
    }

    renderSkills('all');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => {
                b.classList.remove('active');
                b.setAttribute('aria-selected', 'false');
            });
            btn.classList.add('active');
            btn.setAttribute('aria-selected', 'true');
            renderSkills(btn.getAttribute('data-filter'));
        });
    });
}

/* ==========================================================================
   3. FEATURED PROJECTS GRID
   ========================================================================== */
function initProjects() {
    const projectsContainer = document.getElementById('projectsContainer');
    if (!projectsContainer || !portfolioData?.projects) return;

    projectsContainer.innerHTML = portfolioData.projects.map((project, index) => {
        const techTags = project.technologies
            .map(tech => `<span class="tech-pill">${tech}</span>`)
            .join('');

        const liveLink = project.liveUrl
            ? `<a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer" class="project-link-btn project-link-primary">
                   <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                   Live Demo
               </a>`
            : '';

        const githubLink = project.githubUrl
            ? `<a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="project-link-btn ${project.liveUrl ? 'project-link-secondary' : 'project-link-primary'}">
                   <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
                   GitHub Repository
               </a>`
            : '';

        return `
            <article class="project-card reveal-up" style="transition-delay: ${(index % 2) * 0.08}s;">
                <div class="project-thumb-wrap">
                    <img src="${project.image}" alt="${project.title} screenshot" class="project-thumb" loading="lazy">
                </div>
                <div class="project-body">
                    <span class="project-category">${project.category}</span>
                    <h3 class="project-title">${project.title}</h3>
                    <p class="project-desc">${project.description}</p>
                    <div class="project-tech-list">${techTags}</div>
                    <div class="project-links">
                        ${liveLink}
                        ${githubLink}
                    </div>
                </div>
            </article>
        `;
    }).join('');
}

/* ==========================================================================
   4. EDUCATION TIMELINE
   ========================================================================== */
function initEducation() {
    const timeline = document.getElementById('educationTimeline');
    if (!timeline || !portfolioData?.education) return;

    timeline.innerHTML = portfolioData.education.map((item, index) => `
        <article class="timeline-item reveal-up" style="transition-delay: ${index * 0.08}s;">
            <span class="timeline-marker" aria-hidden="true"></span>
            <div class="timeline-card">
                <div class="timeline-top">
                    <span class="timeline-period">${item.period}</span>
                    <span class="timeline-type">${item.type}</span>
                </div>
                <h3 class="timeline-title">${item.title}</h3>
                <p class="timeline-institution">${item.institution}</p>
                <p class="timeline-desc">${item.description}</p>
            </div>
        </article>
    `).join('');
}

/* ==========================================================================
   5. NAVBAR (Scroll State, Mobile Hamburger, Active Section Tracker)
   ========================================================================== */
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    const updateScrollState = () => {
        if (!navbar) return;
        navbar.classList.toggle('scrolled', window.scrollY > 30);
    };
    window.addEventListener('scroll', updateScrollState, { passive: true });
    updateScrollState();

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            const isOpen = navMenu.classList.toggle('open');
            navToggle.classList.toggle('open', isOpen);
            navToggle.setAttribute('aria-expanded', String(isOpen));
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('open');
                navToggle.classList.remove('open');
                navToggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    const sections = document.querySelectorAll('section[id]');
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const currentId = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    const targetId = link.getAttribute('href').replace('#', '');
                    link.classList.toggle('active', targetId === currentId);
                });
            }
        });
    }, {
        root: null,
        rootMargin: '-30% 0px -55% 0px',
        threshold: 0
    });

    sections.forEach(sec => sectionObserver.observe(sec));
}

/* ==========================================================================
   6. CONTACT FORM VALIDATION & JOTFORM FORM BACKEND DELIVERY
   ========================================================================== */
function sanitizeInput(value) {
    return value.replace(/[\u0000-\u001F\u007F]/g, '').trim();
}

function initContactForm() {
    const form = document.getElementById('contactForm');
    const statusAlert = document.getElementById('formStatusAlert');
    const submitBtn = document.getElementById('submitBtn');
    if (!form || !statusAlert || !submitBtn) return;

    const defaultBtnHtml = submitBtn.innerHTML;
    let isSubmitting = false;

    const setAlert = (type, html) => {
        statusAlert.className = `form-status-alert ${type}`;
        statusAlert.innerHTML = html;
    };

    const resetButton = () => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = defaultBtnHtml;
    };

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (isSubmitting) return;

        // Honeypot check: silently ignore automated bot submissions
        const honeypot = form.elements['_gotcha']?.value || '';
        if (honeypot.trim() !== '') {
            return;
        }

        const name = sanitizeInput(form.elements['name'].value);
        const email = sanitizeInput(form.elements['email'].value);
        const subject = sanitizeInput(form.elements['subject'].value);
        const message = form.elements['message'].value.trim();

        // Required fields & empty-input validation
        if (!name || !email || !subject || !message) {
            setAlert('error', `<strong>Please fill out all required fields</strong> before sending.`);
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            setAlert('error', `<strong>Invalid email address:</strong> Please enter a valid email format.`);
            return;
        }

        const submitUrl = portfolioData?.contactForm?.submitUrl || '';
        const submissionKey = portfolioData?.contactForm?.submissionKey || '';
        if (!submitUrl || !submissionKey) {
            setAlert('error', `Unable to send your message right now. Please try again.`);
            return;
        }

        // Prevent duplicate submissions & show loading state
        isSubmitting = true;
        submitBtn.disabled = true;
        submitBtn.innerHTML = `<span class="btn-spinner" aria-hidden="true"></span> Sending Message...`;
        statusAlert.className = 'form-status-alert';
        statusAlert.innerHTML = '';

        try {
            const response = await fetch(submitUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    submission_key: submissionKey,
                    data: {
                        name,
                        email,
                        subject,
                        message
                    }
                })
            });

            const result = await response.json().catch(() => null);
            if (!response.ok || result?.responseCode !== 200 || result?.content?.success !== true) {
                throw new Error('Jotform submission rejected');
            }

            form.reset();
            submitBtn.innerHTML = `
                Message Sent Successfully!
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>
            `;
            setAlert(
                'success',
                `Thank you for reaching out! Your message has been sent successfully. I'll get back to you soon.`
            );

            setTimeout(() => {
                resetButton();
                isSubmitting = false;
            }, 4000);
        } catch (err) {
            isSubmitting = false;
            resetButton();
            setAlert('error', `Unable to send your message right now. Please try again.`);
        }
    });
}

/* ==========================================================================
   7. COPY EMAIL BUTTON
   ========================================================================== */
function initCopyEmail() {
    const copyBtn = document.getElementById('copyEmailBtn');
    if (!copyBtn || !portfolioData?.personal?.email) return;

    copyBtn.addEventListener('click', async () => {
        const email = portfolioData.personal.email;
        const labelSpan = copyBtn.querySelector('span');
        try {
            await navigator.clipboard.writeText(email);
            copyBtn.classList.add('copied');
            if (labelSpan) labelSpan.textContent = 'Copied!';
            setTimeout(() => {
                copyBtn.classList.remove('copied');
                if (labelSpan) labelSpan.textContent = 'Copy Email';
            }, 2200);
        } catch {
            prompt('Copy email address:', email);
        }
    });
}

/* ==========================================================================
   8. CV PREVIEW & PRINT/SAVE MODAL
   ========================================================================== */
function initCvModal() {
    const openBtn = document.getElementById('downloadCvBtn');
    const modal = document.getElementById('cvModal');
    const closeBtn = document.getElementById('closeCvBtn');
    const printBtn = document.getElementById('printCvBtn');
    const docBody = document.getElementById('cvDocumentBody');

    if (!openBtn || !modal || !closeBtn || !printBtn || !docBody) return;

    const p = portfolioData.personal;
    const skillsList = portfolioData.technologies.map(t => t.name).join(' • ');
    const eduHtml = portfolioData.education.map(e => `
        <li><strong>${e.title}</strong> — ${e.institution} (${e.period})</li>
    `).join('');
    const projHtml = portfolioData.projects.map(pr => `
        <li><strong>${pr.title}</strong> (${pr.technologies.slice(0, 4).join(', ')}): ${pr.description}</li>
    `).join('');

    docBody.innerHTML = `
        <div class="cv-header">
            <h1>${p.name}</h1>
            <p>${p.title} &bull; ${p.location} &bull; ${p.email} &bull; ${p.phone}</p>
        </div>
        <div class="cv-section">
            <h2>Profile</h2>
            <p>${portfolioData.about.lead}</p>
        </div>
        <div class="cv-section">
            <h2>Technical Skills</h2>
            <p>${skillsList}</p>
        </div>
        <div class="cv-section">
            <h2>Selected Projects</h2>
            <ul>${projHtml}</ul>
        </div>
        <div class="cv-section">
            <h2>Education &amp; Certifications</h2>
            <ul>${eduHtml}</ul>
        </div>
    `;

    const closeModal = () => {
        modal.hidden = true;
        document.body.style.overflow = '';
    };

    openBtn.addEventListener('click', () => {
        modal.hidden = false;
        document.body.style.overflow = 'hidden';
    });

    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !modal.hidden) closeModal();
    });

    printBtn.addEventListener('click', () => {
        window.print();
    });
}

/* ==========================================================================
   9. BACK TO TOP & DYNAMIC YEAR
   ========================================================================== */
function initBackToTop() {
    const backBtn = document.getElementById('backToTopBtn');
    if (!backBtn) return;

    backBtn.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

function initDynamicYear() {
    const yearSpan = document.getElementById('currentYear');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
}

/* ==========================================================================
   10. SUBTLE SCROLL REVEAL SYSTEM
   ========================================================================== */
let revealObserver = null;

function initScrollReveal() {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    document.documentElement.classList.add('reveal-ready');

    revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-revealed');
                observer.unobserve(entry.target);
            }
        });
    }, {
        root: null,
        rootMargin: '0px 0px -40px 0px',
        threshold: 0.08
    });

    observeRevealElements();

    requestAnimationFrame(() => {
        document.querySelectorAll('.hero-section .reveal-up').forEach(el => {
            el.classList.add('is-revealed');
        });
    });
}

function observeRevealElements() {
    if (!revealObserver) return;
    document.querySelectorAll('.reveal-up:not(.is-revealed)').forEach(el => {
        revealObserver.observe(el);
    });
}

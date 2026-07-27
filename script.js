/* ==========================================================================
   SHIFA SHAIKH PORTFOLIO - MAIN INTERACTIVE SCRIPT
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    // ==========================================================================
    // 1. Scroll Progress & Active Page / Navbar Scrolled Class
    // ==========================================================================
    const scrollProgress = document.getElementById('scroll-progress');
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');

    // Highlight active link based on current page URL
    const currentPath = window.location.pathname;
    let pageName = currentPath.split('/').pop();
    if (!pageName || pageName === '') pageName = 'index.html';

    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === pageName || (pageName === 'index.html' && (href === 'index.html' || href === '#hero'))) {
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        }
    });

    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;

        // Sticky Navbar shadow
        if (navbar) {
            if (scrollY > 40) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }

        // Scroll Progress Bar
        const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
        if (totalHeight > 0 && scrollProgress) {
            const progress = (scrollY / totalHeight) * 100;
            scrollProgress.style.width = `${progress}%`;
        }

        // Active Section Link Highlight (if multi-sections present on same page)
        if (sections.length > 1) {
            sections.forEach(section => {
                const sectionHeight = section.offsetHeight;
                const sectionTop = section.offsetTop - 100;
                const sectionId = section.getAttribute('id');

                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    navLinks.forEach(link => {
                        if (link.getAttribute('href') === `#${sectionId}`) {
                            navLinks.forEach(l => l.classList.remove('active'));
                            link.classList.add('active');
                        }
                    });
                }
            });
        }
    });

    // ==========================================================================
    // 2. Custom Cursor Dot & Outline
    // ==========================================================================
    const cursorDot = document.getElementById('cursor-dot');
    const cursorOutline = document.getElementById('cursor-outline');

    if (cursorDot && cursorOutline) {
        document.addEventListener('mousemove', (e) => {
            const posX = e.clientX;
            const posY = e.clientY;

            cursorDot.style.left = `${posX}px`;
            cursorDot.style.top = `${posY}px`;

            cursorOutline.animate({
                left: `${posX}px`,
                top: `${posY}px`
            }, { duration: 150, fill: 'forwards' });
        });
    }

    // ==========================================================================
    // 3. Theme Switcher Logic
    // ==========================================================================
    const themeWidget = document.getElementById('theme-widget');
    const themeTrigger = document.getElementById('theme-trigger-btn');
    const themeBtns = document.querySelectorAll('.theme-dot-btn');

    if (themeTrigger && themeWidget) {
        themeTrigger.addEventListener('click', (e) => {
            e.stopPropagation();
            themeWidget.classList.toggle('active');
        });

        document.addEventListener('click', () => {
            themeWidget.classList.remove('active');
        });
    }

    themeBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const theme = btn.getAttribute('data-theme');
            document.documentElement.setAttribute('data-theme', theme);
            localStorage.setItem('shifa-portfolio-theme', theme);

            themeBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            if (themeWidget) themeWidget.classList.remove('active');
        });
    });

    const savedTheme = localStorage.getItem('shifa-portfolio-theme');
    if (savedTheme) {
        document.documentElement.setAttribute('data-theme', savedTheme);
        const activeBtn = document.querySelector(`.theme-dot-btn[data-theme="${savedTheme}"]`);
        if (activeBtn) {
            themeBtns.forEach(b => b.classList.remove('active'));
            activeBtn.classList.add('active');
        }
    }

    // ==========================================================================
    // 4. Mobile Menu Drawer Toggle
    // ==========================================================================
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('open');
            navMenu.classList.toggle('open');
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('open');
                navMenu.classList.remove('open');
            });
        });
    }

    // ==========================================================================
    // 5. Hero Typewriter Subtitle Effect
    // ==========================================================================
    const typingText = document.getElementById('typing-text');
    const phrases = [
        "Data Scientist & AI Specialist",
        "Python & SQL Developer",
        "BCA Graduate (Grade A+)"
    ];
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeSpeed = 100;

    function typeLoop() {
        if (!typingText) return;

        const currentPhrase = phrases[phraseIndex];

        if (isDeleting) {
            typingText.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
            typeSpeed = 40;
        } else {
            typingText.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
            typeSpeed = 90;
        }

        if (!isDeleting && charIndex === currentPhrase.length) {
            isDeleting = true;
            typeSpeed = 1800; // Pause at end of word
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            typeSpeed = 500;
        }

        setTimeout(typeLoop, typeSpeed);
    }

    setTimeout(typeLoop, 800);

    // ==========================================================================
    // 6. Interactive Tech Canvas Particle Mesh Background
    // ==========================================================================
    const canvas = document.getElementById('tech-canvas-bg');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let width = canvas.width = window.innerWidth;
        let height = canvas.height = window.innerHeight;

        window.addEventListener('resize', () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        });

        const particles = [];
        const particleCount = Math.min(Math.floor(width / 20), 60);

        for (let i = 0; i < particleCount; i++) {
            particles.push({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * 0.8,
                vy: (Math.random() - 0.5) * 0.8,
                radius: Math.random() * 2 + 1
            });
        }

        function drawParticles() {
            ctx.clearRect(0, 0, width, height);

            const isDark = document.documentElement.getAttribute('data-theme') === 'sapphire-dark' || document.documentElement.getAttribute('data-theme') === 'cobalt';
            const particleColor = isDark ? 'rgba(59, 130, 246, 0.4)' : 'rgba(37, 99, 235, 0.25)';
            const lineColor = isDark ? 'rgba(59, 130, 246, 0.08)' : 'rgba(37, 99, 235, 0.06)';

            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];
                p.x += p.vx;
                p.y += p.vy;

                if (p.x < 0 || p.x > width) p.vx *= -1;
                if (p.y < 0 || p.y > height) p.vy *= -1;

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                ctx.fillStyle = particleColor;
                ctx.fill();

                for (let j = i + 1; j < particles.length; j++) {
                    const p2 = particles[j];
                    const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
                    if (dist < 140) {
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(p2.x, p2.y);
                        ctx.strokeStyle = lineColor;
                        ctx.lineWidth = 1;
                        ctx.stroke();
                    }
                }
            }
            requestAnimationFrame(drawParticles);
        }
        drawParticles();
    }

    // ==========================================================================
    // 7. Skills Tab Filter
    // ==========================================================================
    const skillTabBtns = document.querySelectorAll('.skill-tab-btn');
    const skillCards = document.querySelectorAll('.skill-card');

    skillTabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            skillTabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const category = btn.getAttribute('data-category');

            skillCards.forEach(card => {
                if (category === 'all' || card.getAttribute('data-category') === category) {
                    card.style.display = 'block';
                    setTimeout(() => card.style.opacity = '1', 50);
                } else {
                    card.style.opacity = '0';
                    setTimeout(() => card.style.display = 'none', 300);
                }
            });
        });
    });

    // ==========================================================================
    // 8. Projects Tab Filter
    // ==========================================================================
    const projectFilterBtns = document.querySelectorAll('.project-filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    projectFilterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            projectFilterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                if (filter === 'all' || card.getAttribute('data-category') === filter) {
                    card.style.display = 'flex';
                    setTimeout(() => card.style.opacity = '1', 50);
                } else {
                    card.style.opacity = '0';
                    setTimeout(() => card.style.display = 'none', 300);
                }
            });
        });
    });

    // ==========================================================================
    // 9. Intersection Observer for Scroll Reveals
    // ==========================================================================
    const revealElements = document.querySelectorAll('.reveal-on-scroll');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
            }
        });
    }, { threshold: 0.12 });

    revealElements.forEach(el => revealObserver.observe(el));

    // ==========================================================================
    // 10. Contact Form Real-time Validation & Submission
    // ==========================================================================
    const contactForm = document.getElementById('portfolio-contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const nameInput = document.getElementById('contact-name');
            const emailInput = document.getElementById('contact-email');
            const subjectInput = document.getElementById('contact-subject');
            const messageInput = document.getElementById('contact-message');

            let isValid = true;

            // Validate Name
            if (!nameInput.value.trim()) {
                showFieldError('error-name', true);
                isValid = false;
            } else {
                showFieldError('error-name', false);
            }

            // Validate Email
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(emailInput.value.trim())) {
                showFieldError('error-email', true);
                isValid = false;
            } else {
                showFieldError('error-email', false);
            }

            // Validate Subject
            if (!subjectInput.value.trim()) {
                showFieldError('error-subject', true);
                isValid = false;
            } else {
                showFieldError('error-subject', false);
            }

            // Validate Message
            if (!messageInput.value.trim()) {
                showFieldError('error-message', true);
                isValid = false;
            } else {
                showFieldError('error-message', false);
            }

            if (isValid) {
                const submitBtn = document.getElementById('contact-submit-btn');
                submitBtn.disabled = true;
                submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending Message...';

                // Submit form to Web3Forms
                contactForm.submit();
            }
        });
    }

    // Check if user redirected back after submitting form
    if (window.location.search.includes('submitted=true')) {
        setTimeout(() => {
            showToast('Message sent successfully! Shifa will respond shortly.', 'success');
            // Clean URL query parameter
            window.history.replaceState({}, document.title, window.location.pathname);
        }, 300);
    }

    function triggerMailtoFallback(name, email, subject, message) {
        const body = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;
        const mailtoUrl = `mailto:shifa.shaikh262005@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        window.location.href = mailtoUrl;
    }

    function showFieldError(errorId, show) {
        const errorEl = document.getElementById(errorId);
        if (errorEl) {
            errorEl.style.display = show ? 'block' : 'none';
        }
    }
});

// ==========================================================================
// 11. Toast Notification Helper (Global Window Scope)
// ==========================================================================
window.showToast = function (message, type = 'info') {
    const toastContainer = document.getElementById('toast-container');
    if (!toastContainer) return;

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<i class="fa-solid ${type === 'success' ? 'fa-circle-check' : 'fa-info-circle'}"></i> <span>${message}</span>`;

    toastContainer.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => toast.remove(), 300);
    }, 3500);
};

// ==========================================================================
// 12. Copy to Clipboard Helper
// ==========================================================================
window.copyToClipboard = function (text, label) {
    navigator.clipboard.writeText(text).then(() => {
        showToast(`${label} copied to clipboard!`, 'success');
    }).catch(() => {
        showToast(`Failed to copy ${label}`, 'error');
    });
};

// ==========================================================================
// 13. Project Modal Dialog Logic
// ==========================================================================
const projectDetailsData = {
    cafe: {
        title: "Cafe Menu Management System",
        subtitle: "Python & SQL Application",
        image: "assets/project1.png",
        tech: ["Python 3", "Streamlit", "SQL Database", "OOP", "Relational Schema"],
        description: `
            <p>The <strong>Cafe Menu Management System</strong> is a full-featured Python desktop & web application designed to digitize cafe ordering, inventory control, and bill calculation workflows.</p>
            <h4>Key Features:</h4>
            <ul>
                <li><strong>Dynamic Menu Management:</strong> Add, edit, remove, and categorize food and beverage items in real time.</li>
                <li><strong>Interactive Checkout & Billing:</strong> Automatic subtotal calculation, configurable tax rates, and instant receipt log generation.</li>
                <li><strong>Relational DB Integration:</strong> SQL tables structured for storing item IDs, names, prices, categories, and past transaction logs.</li>
                <li><strong>Category & Search Filtering:</strong> Quick search bar enabling cashiers to instantly filter items by category or keyword.</li>
            </ul>
        `
    },
    sales: {
        title: "Sales Data Analytics Dashboard",
        subtitle: "Data Science & Visual Analytics",
        image: "assets/project3.png",
        tech: ["Python", "Pandas", "Matplotlib", "SQL", "Data Preprocessing"],
        description: `
            <p>An exploratory <strong>Data Science Analytics Pipeline</strong> built in Python to process retail sales data and generate automated visual business intelligence dashboards.</p>
            <h4>Key Highlights:</h4>
            <ul>
                <li><strong>Automated Data Cleaning:</strong> Handled missing values, standardized timestamps, and formatted currency fields using Pandas.</li>
                <li><strong>SQL Aggregations:</strong> Executed SQL queries to compute monthly revenue growth, top-performing product categories, and customer segmentation.</li>
                <li><strong>Data Visualization:</strong> Formatted clear chart visuals using Matplotlib for decision-making analysis.</li>
            </ul>
        `
    },
    ai: {
        title: "AI Concepts & Logic Engine",
        subtitle: "Artificial Intelligence & Problem Solving",
        image: "assets/project2.png",
        tech: ["Python", "AI Algorithms", "Inference Logic", "Rule-Based Systems"],
        description: `
            <p>A specialized project demonstrating <strong>Artificial Intelligence Algorithms</strong> and rule-based decision logic to solve structural problem-solving benchmarks.</p>
            <h4>Key Concepts Implemented:</h4>
            <ul>
                <li><strong>Search & Problem Solving:</strong> State-space search trees and heuristic evaluation functions.</li>
                <li><strong>Rule-Based Logic Engine:</strong> Decision tree models simulating automated expert advice.</li>
                <li><strong>Certified Framework:</strong> Built as part of AI Fluency and Intelligent Systems coursework.</li>
            </ul>
        `
    }
};

window.openProjectModal = function (projectId) {
    const modal = document.getElementById('project-modal');
    const contentArea = document.getElementById('modal-content-area');
    const data = projectDetailsData[projectId];

    if (!modal || !contentArea || !data) return;

    contentArea.innerHTML = `
        <div class="project-modal-view">
            <img src="${data.image}" alt="${data.title}" style="width: 100%; height: 260px; object-fit: cover; border-radius: 12px; margin-bottom: 20px;">
            <span class="project-category">${data.subtitle}</span>
            <h2 style="font-size: 1.8rem; margin: 6px 0 16px 0;">${data.title}</h2>
            
            <div class="project-tags" style="margin-bottom: 20px;">
                ${data.tech.map(t => `<span class="tech-tag">${t}</span>`).join('')}
            </div>

            <div class="modal-desc-body" style="font-size: 0.95rem; color: var(--text-secondary); line-height: 1.7;">
                ${data.description}
            </div>

            <div style="margin-top: 24px; display: flex; gap: 12px;">
                <a href="https://github.com/shifashaikh" target="_blank" class="btn btn-primary btn-sm"><i class="fa-brands fa-github"></i> View GitHub Repository</a>
                <button class="btn btn-outline btn-sm" onclick="closeProjectModal()">Close</button>
            </div>
        </div>
    `;

    modal.classList.add('active');
};

window.closeProjectModal = function () {
    const modal = document.getElementById('project-modal');
    if (modal) modal.classList.remove('active');
};

// ==========================================================================
// 14. Resume Modal & Download Logic
// ==========================================================================
window.openResumeModal = function () {
    const modal = document.getElementById('resume-modal');
    if (modal) modal.classList.add('active');
};

window.closeResumeModal = function () {
    const modal = document.getElementById('resume-modal');
    if (modal) modal.classList.remove('active');
};

window.downloadResume = function () {
    // Generate a downloadable text resume / printable document trigger
    const resumeText = `
====================================================================
SHIFA SHAIKH - RESUME
Data Science & AI Aspirant | Python & SQL Developer
Location: Chittorgarh, Rajasthan, India
Email: shifa.shaikh262005@gmail.com | Phone: +91 6375799833
LinkedIn: https://www.linkedin.com/in/shifa-shaikh-3288ab395
GitHub: https://github.com/shifashaikh
====================================================================

OBJECTIVE:
Motivated BCA graduate seeking entry-level opportunities or internships 
in Data Science, Artificial Intelligence, and Python Engineering.

EDUCATION:
- Bachelor of Computer Applications (BCA)
  Mohanlal Sukhadia University (MLSU) | Chittorgarh, Rajasthan
  Academic Record: Grade A+ Standing (Graduating 2026)

SKILLS:
- Languages: Python 3 (OOP, Scripting), SQL (MySQL), HTML5, CSS3, JavaScript (ES6+)
- Data & AI: Pandas, Data Preprocessing, Data Cleaning, Matplotlib, AI Theory
- Tools & IDEs: IntelliJ IDEA, VS Code, Replit, Git & GitHub

PROJECTS:
- Cafe Menu Management System (Python & SQL)
  Interactive desktop/web application enabling cafe staff to add, search, and 
  manage food menu items, with automated receipt calculation and database storage.

- Sales & Revenue Data Analytics Dashboard (Data Science)
  Data analysis pipeline ingesting CSV transaction data, using Pandas and SQL 
  grouping queries to output visual analytics graphs.

CERTIFICATIONS:
- AI Fluency & Intelligent Systems Certification
====================================================================
`;

    const blob = new Blob([resumeText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Shifa_Shaikh_Resume.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    showToast('Shifa Shaikh Resume downloaded!', 'success');
};

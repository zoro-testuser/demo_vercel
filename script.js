// ===== KAWASAKI WEBSITE - MAIN SCRIPT =====

document.addEventListener('DOMContentLoaded', () => {

    // ===== PRELOADER =====
    const preloader = document.getElementById('preloader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.classList.add('loaded');
        }, 2200);
    });

    // Fallback — hide preloader after 4s max
    setTimeout(() => preloader.classList.add('loaded'), 4000);

    // ===== CUSTOM CURSOR =====
    const cursor = document.getElementById('cursor');
    const follower = document.getElementById('cursor-follower');
    let mouseX = 0, mouseY = 0;
    let followerX = 0, followerY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        cursor.style.left = mouseX - 4 + 'px';
        cursor.style.top = mouseY - 4 + 'px';
    });

    function animateFollower() {
        followerX += (mouseX - followerX) * 0.12;
        followerY += (mouseY - followerY) * 0.12;
        follower.style.left = followerX - 18 + 'px';
        follower.style.top = followerY - 18 + 'px';
        requestAnimationFrame(animateFollower);
    }
    animateFollower();

    // Hover effects on interactive elements
    const hoverElements = document.querySelectorAll('a, button, .model-card, .tech-card, .filter-btn, input, textarea, select');
    hoverElements.forEach(el => {
        el.addEventListener('mouseenter', () => follower.classList.add('hover'));
        el.addEventListener('mouseleave', () => follower.classList.remove('hover'));
    });

    // ===== NAVBAR SCROLL EFFECT =====
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');

    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;

        // Navbar background
        if (scrollY > 80) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active nav link based on scroll position
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 200;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('data-section') === sectionId) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });

    // ===== MOBILE NAV TOGGLE =====
    const navToggle = document.getElementById('nav-toggle');
    const navLinksContainer = document.getElementById('nav-links');

    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navLinksContainer.classList.toggle('active');
    });

    // Close mobile nav on link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navLinksContainer.classList.remove('active');
        });
    });

    // ===== HERO PARTICLES =====
    const particlesContainer = document.getElementById('hero-particles');

    function createParticles() {
        for (let i = 0; i < 40; i++) {
            const particle = document.createElement('div');
            particle.classList.add('particle');
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = (Math.random() * 100 + 100) + '%';
            particle.style.width = Math.random() * 3 + 1 + 'px';
            particle.style.height = particle.style.width;
            particle.style.animationDuration = Math.random() * 8 + 6 + 's';
            particle.style.animationDelay = Math.random() * 10 + 's';
            particlesContainer.appendChild(particle);
        }
    }
    createParticles();

    // ===== COUNTER ANIMATION =====
    const statNumbers = document.querySelectorAll('.stat-number[data-target]');

    function animateCounter(el) {
        const target = parseInt(el.getAttribute('data-target'));
        const duration = 2000;
        const start = performance.now();

        function update(currentTime) {
            const elapsed = currentTime - start;
            const progress = Math.min(elapsed / duration, 1);

            // Ease out quart
            const eased = 1 - Math.pow(1 - progress, 4);
            const current = Math.floor(eased * target);

            el.textContent = current.toLocaleString();

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                el.textContent = target.toLocaleString();
            }
        }

        requestAnimationFrame(update);
    }

    // Observe hero stats
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const numbers = entry.target.querySelectorAll('.stat-number[data-target]');
                numbers.forEach(num => animateCounter(num));
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    const heroStats = document.querySelector('.hero-stats');
    if (heroStats) statsObserver.observe(heroStats);

    // ===== SCROLL REVEAL ANIMATION =====
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

    // Observe model cards
    const modelCards = document.querySelectorAll('.model-card');
    modelCards.forEach((card, index) => {
        card.style.transitionDelay = (index * 0.12) + 's';
        revealObserver.observe(card);
    });

    // Observe tech cards
    const techCards = document.querySelectorAll('.tech-card');
    techCards.forEach((card, index) => {
        card.style.transitionDelay = (index * 0.15) + 's';
        revealObserver.observe(card);
    });

    // Observe timeline items
    const timelineItems = document.querySelectorAll('.timeline-item');
    timelineItems.forEach((item, index) => {
        item.style.transitionDelay = (index * 0.15) + 's';
        revealObserver.observe(item);
    });

    // ===== MODEL FILTER =====
    const filterBtns = document.querySelectorAll('.filter-btn');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            modelCards.forEach(card => {
                const category = card.getAttribute('data-category');

                if (filter === 'all' || category === filter) {
                    card.classList.remove('hidden');
                    // Re-trigger visibility animation
                    card.classList.remove('visible');
                    setTimeout(() => card.classList.add('visible'), 50);
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });

    // ===== BIKE DATA FOR MODAL =====
    const bikeData = {
        h2r: {
            name: 'Ninja H2R',
            category: 'SUPERSPORT',
            image: 'images/ninja-h2r.png',
            description: 'The Kawasaki Ninja H2R is the pinnacle of Kawasaki engineering — a track-only supercharged hypersport bike that represents decades of expertise in supercharger technology. With its mirror-coated bodywork and 326 horsepower, it remains the world\'s most powerful production motorcycle.',
            specs: [
                { value: '326', label: 'Horsepower' },
                { value: '998cc', label: 'Engine' },
                { value: '216kg', label: 'Wet Weight' },
                { value: '0-100: 2.5s', label: 'Acceleration' }
            ],
            price: '$55,000'
        },
        zx10r: {
            name: 'Ninja ZX-10R',
            category: 'SUPERSPORT',
            image: 'images/ninja-zx10r.png',
            description: 'The six-time WorldSBK championship-winning machine. The Ninja ZX-10R brings racetrack DNA to the road with its 998cc inline-four engine, advanced electronics package, and track-ready suspension. Born to race, built to win.',
            specs: [
                { value: '203', label: 'Horsepower' },
                { value: '998cc', label: 'Engine' },
                { value: '207kg', label: 'Wet Weight' },
                { value: '0-100: 2.9s', label: 'Acceleration' }
            ],
            price: '$17,399'
        },
        zh2: {
            name: 'Z H2',
            category: 'NAKED',
            image: 'images/z-h2.png',
            description: 'The Z H2 brings supercharged fury to the naked bike segment. Featuring the balanced supercharger from the H2 platform in a aggressive streetfighter chassis, it delivers explosive acceleration with a commanding upright riding position.',
            specs: [
                { value: '200', label: 'Horsepower' },
                { value: '998cc', label: 'Engine' },
                { value: '239kg', label: 'Wet Weight' },
                { value: '0-100: 2.8s', label: 'Acceleration' }
            ],
            price: '$15,399'
        },
        z900: {
            name: 'Z900',
            category: 'NAKED',
            image: 'images/z900.png',
            description: 'The Z900 is the ultimate supernaked — agile, powerful, and intuitively connected to the rider. Its 948cc inline-four delivers exhilarating performance through a lightweight trellis frame with Sugomi-inspired aggressive styling.',
            specs: [
                { value: '125', label: 'Horsepower' },
                { value: '948cc', label: 'Engine' },
                { value: '210kg', label: 'Wet Weight' },
                { value: '0-100: 3.2s', label: 'Acceleration' }
            ],
            price: '$9,299'
        },
        versys: {
            name: 'Versys 650',
            category: 'ADVENTURE',
            image: 'images/versys-650.png',
            description: 'The Versys 650 bridges the gap between touring comfort and sport performance. Its versatile 649cc parallel-twin engine and upright ergonomics make it the perfect all-rounder for daily commutes and weekend adventures alike.',
            specs: [
                { value: '69', label: 'Horsepower' },
                { value: '649cc', label: 'Engine' },
                { value: '218kg', label: 'Wet Weight' },
                { value: '0-100: 4.1s', label: 'Acceleration' }
            ],
            price: '$8,499'
        }
    };

    // ===== MODAL FUNCTIONALITY =====
    const modalOverlay = document.getElementById('modal-overlay');
    const modalImage = document.getElementById('modal-image');
    const modalInfo = document.getElementById('modal-info');
    const modalClose = document.getElementById('modal-close');

    function openModal(bikeKey) {
        const bike = bikeData[bikeKey];
        if (!bike) return;

        modalImage.innerHTML = `<img src="${bike.image}" alt="${bike.name}">`;
        modalInfo.innerHTML = `
            <div class="modal-category">${bike.category}</div>
            <h2 class="modal-title">${bike.name}</h2>
            <p class="modal-description">${bike.description}</p>
            <div class="modal-specs-grid">
                ${bike.specs.map(s => `
                    <div class="modal-spec">
                        <span class="modal-spec-value">${s.value}</span>
                        <span class="modal-spec-label">${s.label}</span>
                    </div>
                `).join('')}
            </div>
            <div class="modal-price">
                <span>STARTING AT</span>
                ${bike.price}
            </div>
            <button class="btn btn-primary btn-full" onclick="closeModalAction()">
                <span class="btn-text">Schedule Test Ride</span>
                <span class="btn-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                </span>
            </button>
        `;

        modalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        modalOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    // Global function for inline onclick
    window.closeModalAction = function () {
        closeModal();
        document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    };

    // Attach click handlers to card buttons
    document.querySelectorAll('.card-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const bikeKey = btn.getAttribute('data-bike');
            openModal(bikeKey);
        });
    });

    // Close modal
    modalClose.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) closeModal();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });

    // ===== CONTACT FORM =====
    const contactForm = document.getElementById('contact-form');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const submitBtn = document.getElementById('submit-btn');
        const originalText = submitBtn.querySelector('.btn-text').textContent;

        submitBtn.querySelector('.btn-text').textContent = 'Sending...';
        submitBtn.disabled = true;

        // Simulate submission
        setTimeout(() => {
            submitBtn.querySelector('.btn-text').textContent = '✓ Request Sent!';
            submitBtn.style.background = 'var(--kawa-green-dark)';

            setTimeout(() => {
                submitBtn.querySelector('.btn-text').textContent = originalText;
                submitBtn.style.background = '';
                submitBtn.disabled = false;
                contactForm.reset();
            }, 2500);
        }, 1500);
    });

    // ===== SMOOTH SCROLL FOR NAV LINKS =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetEl = document.querySelector(targetId);
            if (targetEl) {
                targetEl.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // ===== PARALLAX ON HERO IMAGE =====
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        const heroBg = document.querySelector('.hero-bg-img');
        if (heroBg && scrollY < window.innerHeight) {
            heroBg.style.transform = `scale(1.1) translateY(${scrollY * 0.3}px)`;
        }
    });

    // ===== MAGNETIC EFFECT ON BUTTONS =====
    document.querySelectorAll('.btn-primary').forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            btn.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
        });

        btn.addEventListener('mouseleave', () => {
            btn.style.transform = '';
        });
    });

    // ===== TILT EFFECT ON MODEL CARDS =====
    modelCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width;
            const y = (e.clientY - rect.top) / rect.height;
            const tiltX = (y - 0.5) * 6;
            const tiltY = (x - 0.5) * -6;

            card.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-8px)`;

            // Move glow
            const glow = card.querySelector('.card-glow');
            glow.style.left = (x * 100 - 50) + '%';
            glow.style.top = (y * 100 - 50) + '%';
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });

});

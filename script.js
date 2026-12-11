/* ==========================================================================
   YourDesigns® — Interactive Portfolio Engine
   Preloader • Magnetic Cursor • 3D Tilt • Scroll Reveals • Project Modal
   ========================================================================== */

(() => {
    "use strict";

    const PROJECTS_DATA = {
        1: {
            title: "KINETIX™ Performance Drink",
            category: "BRAND IDENTITY • PACKAGING",
            year: "2026",
            client: "Kinetix Beverage Co.",
            deliverables: "Logo System, Can Dielines, 3D Renders, Launch Kit",
            tools: "Illustrator, Blender 3D, Photoshop",
            image: "images/project-01.webp",
            desc: "A high-energy visual identity and metallic aluminum can series engineered for maximum shelf impact. Features custom kinetic typography and vibrant acid-lime color coding."
        },
        2: {
            title: "SOLARIS Sound Festival",
            category: "POSTER SERIES • TYPOGRAPHY",
            year: "2026",
            client: "Solaris Live Events",
            deliverables: "Key Visuals, 6-Poster Series, Stage Banners, Wristbands",
            tools: "Illustrator, InDesign, Photoshop",
            image: "images/project-02.webp",
            desc: "Swiss-inspired modular grid posters celebrating electronic and ambient music. Built with bold typographic contrasts and rhythmic geometric patterns."
        },
        3: {
            title: "APEX // Streetwear Drop",
            category: "APPAREL • BRAND IDENTITY",
            year: "2025",
            client: "Apex Apparel",
            deliverables: "Graphic Tees, Woven Labels, Packaging, Lookbook",
            tools: "Photoshop, Illustrator, InDesign",
            image: "images/project-03.webp",
            desc: "Capsule streetwear collection blending technical blueprint graphics, custom woven garment tags, matte black packaging, and lookbook layout."
        },
        4: {
            title: "MONO // Type Foundry",
            category: "EDITORIAL • TYPE DESIGN",
            year: "2025",
            client: "Mono Foundry",
            deliverables: "Type Specimen Book, Glyph Posters, Digital Showcase",
            tools: "InDesign, Glyphs, Illustrator",
            image: "images/project-04.webp",
            desc: "A brutalist print specimen and poster collection demonstrating variable weights, technical ligatures, and architectural grid discipline."
        },
        5: {
            title: "VELOURA Botanicals",
            category: "LUXURY PACKAGING",
            year: "2026",
            client: "Veloura Skincare",
            deliverables: "Packaging Architecture, Foil Stamping, Bottle Labels",
            tools: "Illustrator, Dimension, Photoshop",
            image: "images/project-05.webp",
            desc: "Minimalist, tactile packaging for an organic botanical skincare line using blind debossing, matte earth tones, and delicate serif typography."
        },
        6: {
            title: "AURA Spatial Audio",
            category: "3D ART DIRECTION",
            year: "2026",
            client: "Aura Acoustics",
            deliverables: "3D Product Key Visuals, Lighting Studies, Social Ads",
            tools: "Blender 3D, After Effects, Photoshop",
            image: "images/project-06.webp",
            desc: "Photorealistic 3D product renders and campaign art direction highlighting brushed anodized aluminum textures and acoustic wave geometry."
        },
        7: {
            title: "NOCTURNE Gatefold LP",
            category: "ALBUM ART • PACKAGING",
            year: "2025",
            client: "Nocturne Records",
            deliverables: "Gatefold Vinyl Sleeve, Inner Jacket, Lyric Booklet",
            tools: "Photoshop, Illustrator, InDesign",
            image: "images/project-07.webp",
            desc: "Limited-edition gatefold vinyl packaging featuring iridescent foil accents, moody atmospheric photography, and custom tracklist typography."
        },
        8: {
            title: "VERDANT Coffee Roasters",
            category: "PACKAGING • ILLUSTRATION",
            year: "2025",
            client: "Verdant Roastery",
            deliverables: "Coffee Pouches, Botanical Illustrations, Cup Sleeves",
            tools: "Illustrator, Procreate, Photoshop",
            image: "images/project-08.webp",
            desc: "Hand-crafted botanical illustrations paired with a clean origin-labeling system across 5 single-origin roast bags."
        },
        9: {
            title: "CYBERIA Design Expo",
            category: "3D • EVENT IDENTITY",
            year: "2026",
            client: "Cyberia Summit",
            deliverables: "3D Chrome Totems, Lanyards, Social Motion Stills",
            tools: "Blender 3D, Illustrator, After Effects",
            image: "images/project-09.webp",
            desc: "Futuristic visual identity for a creative technology summit, centered around liquid chrome 3D typography and neon Wayfinding."
        },
        10: {
            title: "ORBITAL Global Fintech",
            category: "BRAND SYSTEM • SOCIAL KIT",
            year: "2026",
            client: "Orbital Pay",
            deliverables: "Rebrand, Geometric Emblem, Metal Card Design, Social Templates",
            tools: "Figma, Illustrator, Photoshop",
            image: "images/project-10.webp",
            desc: "A sharp, trust-building fintech rebrand featuring a precision-constructed orbital mark, dark-mode UI cards, and modular social assets."
        },
        11: {
            title: "PRISM // Creative Collective",
            category: "IDENTITY • STATIONERY",
            year: "2026",
            client: "Prism Collective",
            deliverables: "Brand Guidelines Book, Stationery Suite, Tote Bags & Stickers",
            tools: "Illustrator, InDesign, Photoshop",
            image: "images/project-11.webp",
            desc: "Vibrant refracted-light visual identity for an indie creative collective, featuring a full brand book, stationery suite, and studio collateral."
        },
        12: {
            title: "KAIROS // Architecture Issue",
            category: "EDITORIAL • PRINT",
            year: "2025",
            client: "Kairos Press",
            deliverables: "Magazine Layout, Cover Art, Architectural Grid System",
            tools: "InDesign, Illustrator, Photoshop",
            image: "images/project-12.webp",
            desc: "Editorial art direction for an independent brutalist architecture publication, balancing generous whitespace with bold typographic anchors."
        }
    };

    /* ------------------------------------------------------------------------
       1. PRELOADER CURTAIN
       ------------------------------------------------------------------------ */
    const preloader = document.getElementById("preloader");
    const preloaderPercent = document.getElementById("preloaderPercent");
    const preloaderBarFill = document.getElementById("preloaderBarFill");

    let progress = 0;
    const loadTimer = setInterval(() => {
        progress += Math.floor(Math.random() * 14) + 8;
        if (progress >= 100) {
            progress = 100;
            clearInterval(loadTimer);
            setTimeout(() => {
                preloader?.classList.add("is-done");
                document.body.classList.remove("is-loading");
                document.body.classList.add("is-ready");
                triggerInitialReveals();
            }, 220);
        }
        if (preloaderPercent) preloaderPercent.textContent = `${String(progress).padStart(2, "0")}%`;
        if (preloaderBarFill) preloaderBarFill.style.width = `${progress}%`;
    }, 45);

    /* ------------------------------------------------------------------------
       2. SCROLL PROGRESS & NAVBAR
       ------------------------------------------------------------------------ */
    const scrollProgress = document.getElementById("scrollProgress");
    const navbar = document.getElementById("navbar");

    window.addEventListener("scroll", () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        if (scrollProgress) scrollProgress.style.width = `${pct}%`;
        if (navbar) navbar.classList.toggle("scrolled", scrollTop > 40);
    }, { passive: true });

    /* ------------------------------------------------------------------------
       3. MOBILE DRAWER
       ------------------------------------------------------------------------ */
    const menuToggle = document.getElementById("menuToggle");
    const mobileDrawer = document.getElementById("mobileDrawer");

    const closeDrawer = () => {
        menuToggle?.classList.remove("is-open");
        mobileDrawer?.classList.remove("is-open");
        menuToggle?.setAttribute("aria-expanded", "false");
        mobileDrawer?.setAttribute("aria-hidden", "true");
    };

    menuToggle?.addEventListener("click", () => {
        const open = !mobileDrawer.classList.contains("is-open");
        menuToggle.classList.toggle("is-open", open);
        mobileDrawer.classList.toggle("is-open", open);
        menuToggle.setAttribute("aria-expanded", String(open));
        mobileDrawer.setAttribute("aria-hidden", String(!open));
    });

    document.querySelectorAll(".mobile-link").forEach((link) => {
        link.addEventListener("click", closeDrawer);
    });

    /* ------------------------------------------------------------------------
       4. CUSTOM MAGNETIC CURSOR & HERO GLOW PARALLAX
       ------------------------------------------------------------------------ */
    const cursorDot = document.getElementById("cursorDot");
    const cursorRing = document.getElementById("cursorRing");
    const cursorLabel = document.getElementById("cursorLabel");
    const heroGlow1 = document.getElementById("heroGlow1");
    const heroGlow2 = document.getElementById("heroGlow2");

    const isTouchDevice = window.matchMedia("(hover: none), (pointer: coarse)").matches;

    if (!isTouchDevice && cursorDot && cursorRing) {
        let mouseX = window.innerWidth / 2;
        let mouseY = window.innerHeight / 2;
        let ringX = mouseX;
        let ringY = mouseY;

        window.addEventListener("mousemove", (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            document.body.classList.add("cursor-active");
            cursorDot.style.left = `${mouseX}px`;
            cursorDot.style.top = `${mouseY}px`;

            // Subtle hero glow parallax
            if (heroGlow1 && heroGlow2 && window.scrollY < window.innerHeight) {
                const dx = (mouseX / window.innerWidth - 0.5) * 45;
                const dy = (mouseY / window.innerHeight - 0.5) * 45;
                heroGlow1.style.transform = `translate(${dx}px, ${dy}px)`;
                heroGlow2.style.transform = `translate(${-dx}px, ${-dy}px)`;
            }
        });

        const animateCursor = () => {
            ringX += (mouseX - ringX) * 0.16;
            ringY += (mouseY - ringY) * 0.16;
            cursorRing.style.left = `${ringX}px`;
            cursorRing.style.top = `${ringY}px`;
            requestAnimationFrame(animateCursor);
        };
        requestAnimationFrame(animateCursor);

        // Interactive cursor labels & hover states
        document.querySelectorAll("a, button, [data-cursor]").forEach((el) => {
            el.addEventListener("mouseenter", () => {
                const label = el.getAttribute("data-cursor");
                if (label && cursorLabel) {
                    cursorLabel.textContent = label;
                    document.body.classList.add("cursor-labeled");
                } else {
                    document.body.classList.add("cursor-hover");
                }
            });

            el.addEventListener("mouseleave", () => {
                document.body.classList.remove("cursor-hover", "cursor-labeled");
            });
        });

        // Magnetic button pull
        document.querySelectorAll(".magnetic").forEach((el) => {
            el.addEventListener("mousemove", (e) => {
                const rect = el.getBoundingClientRect();
                const relX = e.clientX - rect.left - rect.width / 2;
                const relY = e.clientY - rect.top - rect.height / 2;
                el.style.transform = `translate(${relX * 0.16}px, ${relY * 0.16}px)`;
            });
            el.addEventListener("mouseleave", () => {
                el.style.transform = "";
            });
        });
    }

    /* ------------------------------------------------------------------------
       5. SMART IMAGE SLOT FALLBACK (Wireframe Placeholder When Empty)
       ------------------------------------------------------------------------ */
    const setupImageSlot = (img) => {
        const slot = img.closest(".image-slot");
        if (!slot) return;

        const markEmpty = () => slot.classList.add("is-empty");
        const markLoaded = () => slot.classList.remove("is-empty");

        img.addEventListener("error", markEmpty);
        img.addEventListener("load", () => {
            if (img.naturalWidth > 0) markLoaded();
            else markEmpty();
        });

        if (img.complete) {
            if (img.naturalWidth === 0) markEmpty();
            else markLoaded();
        }
    };

    document.querySelectorAll(".image-slot img").forEach(setupImageSlot);

    /* ------------------------------------------------------------------------
       6. SCROLL REVEALS & STAT COUNTERS
       ------------------------------------------------------------------------ */
    const revealObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("in-view");
                    revealObserver.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    function triggerInitialReveals() {
        document.querySelectorAll(".reveal-up, .reveal-scale").forEach((el) => {
            revealObserver.observe(el);
        });
    }

    // Animated Stat Counters
    const statNumbers = document.querySelectorAll(".stat-num[data-count]");
    const statsObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                const el = entry.target;
                const target = Number(el.dataset.count || 0);
                const duration = 1200;
                const start = performance.now();

                const tick = (now) => {
                    const t = Math.min((now - start) / duration, 1);
                    const eased = 1 - Math.pow(1 - t, 3);
                    el.textContent = Math.round(eased * target);
                    if (t < 1) requestAnimationFrame(tick);
                };
                requestAnimationFrame(tick);
                statsObserver.unobserve(el);
            });
        },
        { threshold: 0.4 }
    );

    statNumbers.forEach((el) => statsObserver.observe(el));

    /* ------------------------------------------------------------------------
       7. 3D TILT EFFECT ON CARDS
       ------------------------------------------------------------------------ */
    if (!isTouchDevice) {
        document.querySelectorAll("[data-tilt]").forEach((card) => {
            card.addEventListener("mousemove", (e) => {
                const rect = card.getBoundingClientRect();
                const x = (e.clientX - rect.left) / rect.width - 0.5;
                const y = (e.clientY - rect.top) / rect.height - 0.5;
                card.style.transform = `perspective(900px) rotateX(${(-y * 6).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg) translateY(-4px)`;
            });
            card.addEventListener("mouseleave", () => {
                card.style.transform = "";
            });
        });
    }

    /* ------------------------------------------------------------------------
       8. PROJECT CATEGORY FILTERS
       ------------------------------------------------------------------------ */
    const filterBtns = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card");

    filterBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            const filter = btn.dataset.filter;
            filterBtns.forEach((b) => {
                b.classList.toggle("active", b === btn);
                b.setAttribute("aria-selected", String(b === btn));
            });

            projectCards.forEach((card) => {
                const match = filter === "all" || card.dataset.category === filter;
                card.classList.toggle("is-hidden", !match);
                if (match) {
                    card.classList.add("in-view");
                }
            });
        });
    });

    /* ------------------------------------------------------------------------
       9. PROJECT CASE STUDY MODAL
       ------------------------------------------------------------------------ */
    const modal = document.getElementById("projectModal");
    const modalClose = document.getElementById("modalClose");
    const modalImg = document.getElementById("modalImg");
    const modalImageWrap = document.getElementById("modalImageWrap");
    const modalSlotBadge = document.getElementById("modalSlotBadge");
    const modalSlotPath = document.getElementById("modalSlotPath");
    const modalCat = document.getElementById("modalCat");
    const modalYear = document.getElementById("modalYear");
    const modalTitle = document.getElementById("modalTitle");
    const modalDesc = document.getElementById("modalDesc");
    const modalClient = document.getElementById("modalClient");
    const modalDeliverables = document.getElementById("modalDeliverables");
    const modalTools = document.getElementById("modalTools");

    const openModal = (id) => {
        const data = PROJECTS_DATA[id];
        if (!data || !modal) return;

        modalTitle.textContent = data.title;
        modalCat.textContent = data.category;
        modalYear.textContent = data.year;
        modalDesc.textContent = data.desc;
        modalClient.textContent = data.client;
        modalDeliverables.textContent = data.deliverables;
        modalTools.textContent = data.tools;
        modalSlotBadge.textContent = `PROJECT ${String(id).padStart(2, "0")}`;
        modalSlotPath.textContent = data.image;

        modalImageWrap.classList.remove("is-empty");
        modalImg.src = data.image;
        modalImg.alt = data.title;

        modal.classList.add("is-open");
        modal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
    };

    const closeModal = () => {
        modal?.classList.remove("is-open");
        modal?.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
    };

    projectCards.forEach((card) => {
        card.addEventListener("click", () => openModal(card.dataset.project));
    });

    modalClose?.addEventListener("click", closeModal);
    modal?.addEventListener("click", (e) => {
        if (e.target === modal) closeModal();
    });
    window.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && modal?.classList.contains("is-open")) closeModal();
    });

    /* ------------------------------------------------------------------------
       10. COPY EMAIL & CONTACT FORM FEEDBACK
       ------------------------------------------------------------------------ */
    const copyEmailBtn = document.getElementById("copyEmailBtn");
    const copyBadge = document.getElementById("copyBadge");

    copyEmailBtn?.addEventListener("click", async () => {
        const email = copyEmailBtn.dataset.email || "hello@yourdesigns.studio";
        try {
            await navigator.clipboard.writeText(email);
            if (copyBadge) copyBadge.textContent = "COPIED ✓";
            setTimeout(() => {
                if (copyBadge) copyBadge.textContent = "COPY EMAIL";
            }, 2000);
        } catch {
            if (copyBadge) copyBadge.textContent = email;
        }
    });

    const contactForm = document.getElementById("contactForm");
    const formFeedback = document.getElementById("formFeedback");

    contactForm?.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("clientName")?.value.trim() || "there";
        if (formFeedback) {
            formFeedback.textContent = `✦ Thanks ${name}! Your project brief has been received by YourDesigns.`;
        }
        contactForm.reset();
        setTimeout(() => {
            if (formFeedback) formFeedback.textContent = "";
        }, 5000);
    });

    /* ------------------------------------------------------------------------
       11. FOOTER YEAR
       ------------------------------------------------------------------------ */
    const yearEl = document.getElementById("currentYear");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();

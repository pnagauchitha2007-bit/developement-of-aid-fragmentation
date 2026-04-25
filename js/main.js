// js/main.js - Core functionality and interactive features for AidWatch
// Pink & Maroon Theme | Development Aid Transparency Platform

document.addEventListener('DOMContentLoaded', function() {
    // ==================== ANIMATED COUNTER FOR HERO STATS ====================
    const statNumbers = document.querySelectorAll('.stat-number[data-target]');
    
    function animateNumber(element, target) {
        let current = 0;
        const increment = target / 50;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = target.toLocaleString() + '+';
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current).toLocaleString() + '+';
            }
        }, 30);
    }
    
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                const target = parseInt(element.getAttribute('data-target'));
                if (!isNaN(target) && (element.textContent === '0' || element.textContent === '0+')) {
                    animateNumber(element, target);
                }
                observer.unobserve(element);
            }
        });
    }, observerOptions);
    
    statNumbers.forEach(stat => observer.observe(stat));
    
    // ==================== MOBILE MENU TOGGLE ====================
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileToggle && navLinks) {
        mobileToggle.addEventListener('click', function() {
            if (navLinks.style.display === 'flex') {
                navLinks.style.display = 'none';
            } else {
                navLinks.style.display = 'flex';
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.top = '70px';
                navLinks.style.left = '0';
                navLinks.style.right = '0';
                navLinks.style.background = 'rgba(255, 245, 247, 0.98)';
                navLinks.style.backdropFilter = 'blur(10px)';
                navLinks.style.padding = '1.5rem';
                navLinks.style.gap = '1rem';
                navLinks.style.borderBottom = '1px solid rgba(107, 30, 63, 0.1)';
                navLinks.style.zIndex = '99';
                navLinks.style.boxShadow = '0 4px 12px rgba(0,0,0,0.05)';
            }
        });
        
        // Close mobile menu when window resizes to desktop size
        window.addEventListener('resize', function() {
            if (window.innerWidth > 768) {
                navLinks.style.display = '';
                navLinks.style.flexDirection = '';
                navLinks.style.position = '';
                navLinks.style.top = '';
                navLinks.style.left = '';
                navLinks.style.right = '';
                navLinks.style.background = '';
                navLinks.style.backdropFilter = '';
                navLinks.style.padding = '';
                navLinks.style.gap = '';
                navLinks.style.borderBottom = '';
                navLinks.style.boxShadow = '';
            }
        });
    }
    
    // Close mobile menu when clicking a link
    const navLinkItems = document.querySelectorAll('.nav-links a');
    navLinkItems.forEach(link => {
        link.addEventListener('click', function() {
            if (window.innerWidth <= 768 && navLinks) {
                navLinks.style.display = 'none';
            }
        });
    });
    
    // ==================== SMOOTH SCROLL FOR ANCHOR LINKS ====================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href && href !== '#' && href !== '#0') {
                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }
        });
    });
    
    // ==================== CREATE FLOATING TOAST NOTIFICATION ====================
    window.showToast = function(message, isSuccess = true, duration = 3000) {
        // Remove any existing toasts
        const existingToasts = document.querySelectorAll('.custom-toast');
        existingToasts.forEach(toast => toast.remove());
        
        const toast = document.createElement('div');
        toast.className = 'custom-toast';
        toast.textContent = message;
        toast.style.position = 'fixed';
        toast.style.bottom = '20px';
        toast.style.left = '50%';
        toast.style.transform = 'translateX(-50%)';
        toast.style.backgroundColor = isSuccess ? 'var(--maroon)' : 'var(--pink)';
        toast.style.color = isSuccess ? 'white' : 'var(--maroon)';
        toast.style.padding = '12px 24px';
        toast.style.borderRadius = '40px';
        toast.style.fontSize = '0.9rem';
        toast.style.fontWeight = '500';
        toast.style.zIndex = '1000';
        toast.style.boxShadow = 'var(--shadow)';
        toast.style.fontFamily = "'Inter', sans-serif";
        toast.style.backdropFilter = 'blur(4px)';
        toast.style.whiteSpace = 'nowrap';
        toast.style.maxWidth = '90%';
        toast.style.whiteSpace = 'normal';
        toast.style.textAlign = 'center';
        toast.style.lineHeight = '1.4';
        document.body.appendChild(toast);
        
        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transition = 'opacity 0.3s ease';
            setTimeout(() => toast.remove(), 400);
        }, duration);
    };
    
    // ==================== CTA BUTTON INTERACTIONS ====================
    const ctaButton = document.getElementById('ctaButton');
    if (ctaButton) {
        ctaButton.addEventListener('click', function(e) {
            e.preventDefault();
            showToast('✨ Thank you! A representative will contact you soon.', true);
        });
    }
    
    // Partner and newsletter buttons on solutions page
    const partnerBtn = document.getElementById('partnerBtn');
    const newsletterBtn = document.getElementById('newsletterBtn');
    
    if (partnerBtn) {
        partnerBtn.addEventListener('click', function() {
            showToast('🤝 Thank you! Our partnerships team will contact you within 48 hours.', true);
        });
    }
    
    if (newsletterBtn) {
        newsletterBtn.addEventListener('click', function() {
            showToast('📧 Thanks for subscribing! Check your inbox for confirmation.', true);
        });
    }
    
    // Hero CTA button
    const heroCtaBtn = document.getElementById('heroCtaBtn');
    if (heroCtaBtn) {
        heroCtaBtn.addEventListener('click', function(e) {
            e.preventDefault();
            showToast('🚀 Welcome to AidWatch! Explore the dashboard for insights.', true);
        });
    }
    
    // Demo button
    const demoBtn = document.getElementById('demoBtn');
    if (demoBtn) {
        demoBtn.addEventListener('click', function(e) {
            e.preventDefault();
            showToast('🎥 Demo preview coming soon! Check back for interactive walkthrough.', true);
        });
    }
    
    // Nav demo button
    const navDemoBtn = document.getElementById('navDemoBtn');
    if (navDemoBtn) {
        navDemoBtn.addEventListener('click', function(e) {
            e.preventDefault();
            window.location.href = 'dashboard.html';
        });
    }
    
    // ==================== ADD HOVER EFFECT TO ALL CARDS ====================
    const cards = document.querySelectorAll('.mission-card, .problem-item, .org-card, .solution-card, .stat-card, .feature-card, .story-card, .partner-card, .kpi-card, .dashboard-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.25s ease';
        });
    });
    
    // ==================== BACK TO TOP BUTTON ====================
    const backToTop = document.createElement('button');
    backToTop.innerHTML = '<i class="fas fa-arrow-up"></i>';
    backToTop.setAttribute('aria-label', 'Back to top');
    backToTop.style.position = 'fixed';
    backToTop.style.bottom = '20px';
    backToTop.style.right = '20px';
    backToTop.style.width = '45px';
    backToTop.style.height = '45px';
    backToTop.style.borderRadius = '50%';
    backToTop.style.backgroundColor = 'var(--pink)';
    backToTop.style.color = 'white';
    backToTop.style.border = 'none';
    backToTop.style.cursor = 'pointer';
    backToTop.style.zIndex = '99';
    backToTop.style.boxShadow = 'var(--shadow)';
    backToTop.style.transition = 'all 0.25s ease';
    backToTop.style.display = 'none';
    backToTop.style.fontSize = '1.2rem';
    
    backToTop.addEventListener('mouseenter', () => {
        backToTop.style.backgroundColor = 'var(--maroon)';
        backToTop.style.transform = 'translateY(-3px)';
    });
    backToTop.addEventListener('mouseleave', () => {
        backToTop.style.backgroundColor = 'var(--pink)';
        backToTop.style.transform = 'translateY(0)';
    });
    
    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    
    document.body.appendChild(backToTop);
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTop.style.display = 'block';
        } else {
            backToTop.style.display = 'none';
        }
    });
    
    // ==================== FORM VALIDATION AND SUBSCRIPTION ====================
    const subscribeForm = document.querySelector('.demo-form');
    const emailInput = document.getElementById('subscriberEmail');
    const subscribeBtn = document.getElementById('subscribeBtn');
    
    if (subscribeBtn && emailInput) {
        subscribeBtn.addEventListener('click', function(e) {
            e.preventDefault();
            const email = emailInput.value.trim();
            const emailPattern = /^[^\s@]+@([^\s@]+\.)+[^\s@]+$/;
            
            if (!email) {
                showToast('💌 Please enter your email address.', false);
                emailInput.style.borderColor = 'var(--pink)';
                emailInput.style.outline = 'none';
                setTimeout(() => emailInput.style.borderColor = '', 2000);
            } else if (!emailPattern.test(email)) {
                showToast('🌸 Oops! Please enter a valid email address.', false);
                emailInput.style.borderColor = 'var(--pink)';
                setTimeout(() => emailInput.style.borderColor = '', 2000);
            } else {
                showToast(`🎀 Thank you, ${email}! You're now subscribed to updates.`, true);
                emailInput.value = '';
                
                // Animate the panel
                const panel = document.getElementById('interactivePanel');
                if (panel) {
                    panel.style.transition = 'all 0.2s';
                    panel.style.boxShadow = '0 0 0 3px var(--pink)';
                    setTimeout(() => { panel.style.boxShadow = ''; }, 800);
                }
            }
        });
        
        emailInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                subscribeBtn.click();
            }
        });
    }
    
    // ==================== DASHBOARD FILTER HANDLING ====================
    const yearSelect = document.getElementById('yearSelect');
    const sectorSelect = document.getElementById('sectorSelect');
    const regionSelect = document.getElementById('regionSelect');
    const resetFiltersBtn = document.getElementById('resetFilters');
    
    // KPI elements
    const totalAidEl = document.getElementById('totalAid');
    const activeProjectsEl = document.getElementById('activeProjects');
    const beneficiariesEl = document.getElementById('beneficiaries');
    const impactScoreEl = document.getElementById('impactScore');
    const totalChangeEl = document.getElementById('totalChange');
    const projectChangeEl = document.getElementById('projectChange');
    const beneficiaryChangeEl = document.getElementById('beneficiaryChange');
    const impactChangeEl = document.getElementById('impactChange');
    
    // Data for different years
    const yearData = {
        '2024': { total: '$204.5B', projects: '1,247', beneficiaries: '48.2M', impact: '78.4', totalChange: '↑ 8.2%', projectChange: '↑ 156', beneficiaryChange: '↑ 5.3M', impactChange: '↑ 4.2' },
        '2023': { total: '$189.2B', projects: '1,091', beneficiaries: '42.9M', impact: '74.2', totalChange: '↑ 4.5%', projectChange: '↑ 98', beneficiaryChange: '↑ 3.1M', impactChange: '↑ 2.1' },
        '2022': { total: '$176.8B', projects: '993', beneficiaries: '39.8M', impact: '72.1', totalChange: '↑ 3.2%', projectChange: '↑ 76', beneficiaryChange: '↑ 2.4M', impactChange: '↑ 1.8' },
        '2021': { total: '$168.5B', projects: '917', beneficiaries: '37.4M', impact: '70.3', totalChange: '↑ 2.8%', projectChange: '↑ 54', beneficiaryChange: '↑ 1.9M', impactChange: '↑ 1.5' }
    };
    
    function updateKPIs(year) {
        const data = yearData[year];
        if (data && totalAidEl) {
            totalAidEl.textContent = data.total;
            if (activeProjectsEl) activeProjectsEl.textContent = data.projects;
            if (beneficiariesEl) beneficiariesEl.textContent = data.beneficiaries;
            if (impactScoreEl) impactScoreEl.textContent = data.impact;
            if (totalChangeEl) totalChangeEl.textContent = data.totalChange;
            if (projectChangeEl) projectChangeEl.textContent = data.projectChange;
            if (beneficiaryChangeEl) beneficiaryChangeEl.textContent = data.beneficiaryChange;
            if (impactChangeEl) impactChangeEl.textContent = data.impactChange;
        }
    }
    
    if (yearSelect && sectorSelect && regionSelect) {
        function updateDashboardFilters() {
            const year = yearSelect.value;
            const sector = sectorSelect.value;
            const region = regionSelect.value;
            
            updateKPIs(year);
            
            let filterText = `📊 Dashboard updated: ${year}`;
            if (sector !== 'all') filterText += ` | ${sectorSelect.options[sectorSelect.selectedIndex].text}`;
            if (region !== 'all') filterText += ` | ${regionSelect.options[regionSelect.selectedIndex].text}`;
            
            showToast(filterText, true, 2000);
        }
        
        yearSelect.addEventListener('change', updateDashboardFilters);
        sectorSelect.addEventListener('change', updateDashboardFilters);
        regionSelect.addEventListener('change', updateDashboardFilters);
        
        if (resetFiltersBtn) {
            resetFiltersBtn.addEventListener('click', function() {
                yearSelect.value = '2024';
                sectorSelect.value = 'all';
                regionSelect.value = 'all';
                updateKPIs('2024');
                showToast('✨ Filters reset to default values', true, 2000);
            });
        }
    }
    
    // ==================== DOWNLOAD BUTTON HANDLERS ====================
    const downloadCSV = document.getElementById('downloadCSV');
    const downloadJSON = document.getElementById('downloadJSON');
    const downloadPDF = document.getElementById('downloadPDF');
    
    if (downloadCSV) {
        downloadCSV.addEventListener('click', () => showToast('📄 CSV export ready — Dataset downloaded', true, 2000));
    }
    if (downloadJSON) {
        downloadJSON.addEventListener('click', () => showToast('📄 JSON export ready — Data exported', true, 2000));
    }
    if (downloadPDF) {
        downloadPDF.addEventListener('click', () => showToast('📄 PDF report generation started — Check downloads folder', true, 2000));
    }
    
    // ==================== NAVIGATION ACTIVE STATE ON SCROLL ====================
    const sections = document.querySelectorAll('section[id]');
    const navItems = document.querySelectorAll('.nav-links a');
    
    if (sections.length > 0 && navItems.length > 0) {
        window.addEventListener('scroll', () => {
            let current = '';
            const scrollPosition = window.scrollY + 150;
            
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.offsetHeight;
                if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                    current = section.getAttribute('id');
                }
            });
            
            navItems.forEach(item => {
                item.classList.remove('active');
                const href = item.getAttribute('href');
                if (href && href.includes(current) && current !== '') {
                    item.classList.add('active');
                }
                // Also check for exact match for home page
                if (current === '' && href === 'index.html') {
                    item.classList.add('active');
                }
            });
        });
    }
    
    // ==================== ANIMATE STAT BARS ON SCROLL ====================
    const progressBars = document.querySelectorAll('.progress-fill');
    const barObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                const width = bar.style.width;
                if (width && width !== '0%' && width !== '0') {
                    const originalWidth = width;
                    bar.style.width = '0%';
                    setTimeout(() => {
                        bar.style.width = originalWidth;
                        bar.style.transition = 'width 1s ease-out';
                    }, 100);
                }
                barObserver.unobserve(bar);
            }
        });
    }, { threshold: 0.3 });
    
    progressBars.forEach(bar => barObserver.observe(bar));
    
    // ==================== ADD YEARLY DATA REFRESH NOTIFICATION ====================
    const currentYear = new Date().getFullYear();
    const dataYearNote = document.createElement('div');
    dataYearNote.style.textAlign = 'center';
    dataYearNote.style.fontSize = '0.7rem';
    dataYearNote.style.color = 'var(--gray-text)';
    dataYearNote.style.padding = '0.75rem';
    dataYearNote.style.marginTop = '1rem';
    dataYearNote.style.borderTop = '1px solid var(--pink-light)';
    dataYearNote.style.maxWidth = '1280px';
    dataYearNote.style.margin = '1rem auto 0 auto';
    dataYearNote.innerHTML = `<i class="fas fa-sync-alt"></i> Data updated as of ${currentYear} | Sources: OECD, IATI, World Bank, AidData`;
    
    const mainContent = document.querySelector('main');
    if (mainContent && !document.querySelector('.data-source-note')) {
        dataYearNote.classList.add('data-source-note');
        mainContent.appendChild(dataYearNote);
    }
    
    // ==================== LOAD DATA FROM JSON (if available) ====================
    async function loadDataFromJSON() {
        try {
            const response = await fetch('data/data.json');
            if (response.ok) {
                const jsonData = await response.json();
                console.log('AidWatch data loaded:', jsonData.metadata);
                
                // Update global summary if elements exist
                if (jsonData.global_summary && totalAidEl) {
                    // Optional: Update with real data
                    console.log('Global data available for dashboard integration');
                }
                return jsonData;
            }
        } catch (error) {
            console.log('JSON data file not found — using default values');
        }
        return null;
    }
    
    loadDataFromJSON();
    
    // ==================== PAGE-SPECIFIC INITIALIZATIONS ====================
    
    // Status page: highlight findings on click
    const findings = document.querySelectorAll('.finding');
    findings.forEach(finding => {
        finding.addEventListener('click', function() {
            this.style.backgroundColor = 'var(--pink-soft)';
            setTimeout(() => {
                this.style.backgroundColor = 'white';
            }, 300);
        });
    });
    
    // Solutions page: roadmap milestone interactions
    const timelineItems = document.querySelectorAll('.timeline-item');
    timelineItems.forEach(item => {
        item.addEventListener('click', function() {
            const content = this.querySelector('.timeline-content');
            if (content) {
                content.style.backgroundColor = 'var(--pink-soft)';
                setTimeout(() => {
                    content.style.backgroundColor = 'white';
                }, 400);
            }
        });
    });
    
    // Existing efforts: org card detail expansion
    const orgCards = document.querySelectorAll('.org-card');
    orgCards.forEach(card => {
        card.addEventListener('click', function() {
            showToast(`🔍 More information about ${this.querySelector('h3')?.textContent || 'this organization'} coming soon.`, true, 2000);
        });
    });
    
    // ==================== WINDOW LOAD ANIMATIONS ====================
    window.addEventListener('load', function() {
        // Fade in main content
        document.body.style.opacity = '0';
        document.body.style.transition = 'opacity 0.3s ease';
        document.body.style.opacity = '1';
        
        // Remove any loading states
        console.log('AidWatch platform fully loaded — Pink & Maroon theme active');
    });
    
    // Fix for body opacity
    document.body.style.opacity = '1';
    
    // ==================== RESPONSIVE TABLE HANDLING ====================
    const tables = document.querySelectorAll('.comparison-table');
    tables.forEach(table => {
        if (window.innerWidth <= 768) {
            table.style.overflowX = 'auto';
            table.style.display = 'block';
        }
    });
    
    window.addEventListener('resize', function() {
        tables.forEach(table => {
            if (window.innerWidth <= 768) {
                table.style.overflowX = 'auto';
                table.style.display = 'block';
            } else {
                table.style.overflowX = '';
                table.style.display = '';
            }
        });
    });
    
    // ==================== TOOLTIP FOR STAT CARDS ====================
    const statCards = document.querySelectorAll('.stat-card, .kpi-card, .problem-stat-card');
    statCards.forEach(card => {
        let tooltipText = '';
        const value = card.querySelector('.stat-value, .kpi-value, .stat-number');
        if (value) {
            tooltipText = `Click for more details about ${value.textContent}`;
            card.setAttribute('title', tooltipText);
            card.style.cursor = 'pointer';
            card.addEventListener('click', function() {
                showToast(`📊 ${value.textContent} — Detailed analytics available in Dashboard`, true, 2000);
            });
        }
    });
});
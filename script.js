const PROJECTS = [
    {
        id: '01',
        title: 'NetWatch: Network Monitoring and Diagnostics Platform',
        description: 'A Python-based network monitoring platform designed to monitor device availability, measure response times, record network performance and generate diagnostic reports.',
        tags: ['Python', 'Networking', 'SQLite', 'APIs'],
        status: 'development', 
        image: '',           
        github: ''            
    },
    {
        id: '02',
        title: 'IPAM: IP Address Management System',
        description: 'An IP address management application designed to organize network subnets, manage IP address allocations, document network devices and help identify address allocation conflicts.',
        tags: ['Python', 'SQL', 'IPv4', 'CIDR'],
        status: 'development',
        image: '',
        github: ''
    },
    {
        id: '03',
        title: 'NetBackup: Network Configuration Backup Manager',
        description: 'A configuration management utility designed to organize network device configuration backups, maintain historical versions and identify configuration changes.',
        tags: ['Python', 'SSH', 'Git', 'Automation'],
        status: 'development',
        image: '',
        github: ''
    },
    {
        id: '04',
        title: 'HelpDeskPro: IT Support and Asset Management System',
        description: 'An IT support management application designed to organize support tickets, track incidents, manage IT assets and maintain technical maintenance records.',
        tags: ['Python', 'SQLite', 'Database Management', 'Web Development'],
        status: 'development',
        image: '',
        github: ''
    },
    {
        id: '05',
        title: 'NetLens: Network Traffic Analysis and Reporting Tool',
        description: 'A network traffic analysis application designed to process authorized packet capture files, summarize network protocols, examine traffic patterns and generate understandable network analysis reports.',
        tags: ['Python', 'C', 'Wireshark', 'TCP/IP'],
        status: 'development',
        image: '',
        github: ''
    }
];

function renderProjects() {
    const grid = document.getElementById('projects-grid');
    if (!grid) return;

    const githubIcon = `<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>`;

    grid.innerHTML = PROJECTS.map(project => {
        const isDone = project.status === 'completed' && project.github;
        const chips = project.tags.map(tag => `<span class="chip">${tag}</span>`).join('');
        const shortName = project.title.split(':')[0].toLowerCase();

        const mediaBlock = isDone && project.image
            ? `<div class="project-image">
                   <img src="${project.image}" alt="${project.title}" loading="lazy">
                   <div class="project-overlay">
                       <a href="${project.github}" class="project-link" target="_blank" rel="noopener">View Source &nearr;</a>
                   </div>
               </div>`
            : `<div class="project-blueprint" aria-hidden="true">
                   <div class="blueprint-grid"></div>
                   <div class="blueprint-terminal">
                       <span class="terminal-dot"></span>
                       <code>~/labs/${shortName} &mdash; active build</code>
                   </div>
               </div>`;

        const statusBadge = isDone
            ? `<span class="status status-done">COMPLETED</span>`
            : `<span class="status status-dev"><span class="pulse-dot"></span>IN DEVELOPMENT</span>`;

        const actionFooter = isDone
            ? `<a href="${project.github}" class="repo-btn" target="_blank" rel="noopener">${githubIcon} View on GitHub</a>`
            : `<span class="repo-pending">Repository private during build</span>`;

        return `
            <article class="project-card ${isDone ? 'is-completed' : 'is-dev'}">
                ${mediaBlock}
                <div class="project-content">
                    <p class="meta">
                        <span class="project-num">PROJECT ${project.id}</span>
                        ${statusBadge}
                    </p>
                    <h3 class="project-title">${project.title}</h3>
                    <p class="project-description">${project.description}</p>
                    <div class="chips">${chips}</div>
                    <div class="project-footer">${actionFooter}</div>
                </div>
            </article>
        `;
    }).join('');
}

const BADGES = [
    {
        title: 'Introduction to Cybersecurity',
        issuer: 'Cisco Networking Academy',
        info: 'Click the Card',
        badge: './images/introduction-to-cybersecurity_Cisco.png',
        certificate: './images/introduction_certificate.png',
        link: 'https://www.credly.com/badges/269cf0b8-f19a-4f3c-bd13-f102e3d33acb'
    },
    { title: '', issuer: '', info: '', badge: '', certificate: '', link: '' },
    { title: '', issuer: '', info: '', badge: '', certificate: '', link: '' },
    { title: '', issuer: '', info: '', badge: '', certificate: '', link: '' },
    { title: '', issuer: '', info: '', badge: '', certificate: '', link: '' },
    { title: '', issuer: '', info: '', badge: '', certificate: '', link: '' }
];

function badgeImage(src, alt) {

    return `<img src="${src}" alt="${alt}" onerror="this.hidden=true; this.nextElementSibling.hidden=false">
            <span class="flip-missing" hidden>Add your image here:<br><code>${src}</code></span>`;
}

function renderBadges() {
    document.getElementById('badge-grid').innerHTML = BADGES.map(item => {
        if (!item.title) {
            return `<article class="skill-card badge-card is-empty">
                        <div class="badge-slot" aria-hidden="true">+</div>
                        <h2 class="skill-name">Badge coming soon</h2>
                    </article>`;
        }
        const link = item.link
            ? `<a href="${item.link}" class="repo-btn" target="_blank" rel="noopener">Take a Look</a>`
            : `<span class="repo-pending">Certificate link to be added</span>`;

        return `<article class="skill-card badge-card">
                    <button type="button" class="flip" aria-pressed="false" aria-label="${item.title}: show certificate">
                        <span class="flip-inner">
                            <span class="flip-face">${badgeImage(item.badge, item.title + ' badge')}</span>
                            <span class="flip-face flip-back">${badgeImage(item.certificate, item.title + ' certificate')}</span>
                        </span>
                    </button>
                    <h2 class="skill-name">${item.title}</h2>
                    <p class="skill-description">${item.issuer}</p>
                    <button type="button" class="flip-hint">${item.info}</button>
                    ${link}
                </article>`;
        //From here
        document.querySelectorAll('.flip-hint').forEach(hint => {
            hint.addEventListener('click', () => {
                hint.closest('.badge-card').querySelector('.flip').click();
            });
        });
    }).join('');

    document.querySelectorAll('.flip').forEach(button => {
        button.addEventListener('click', () => {
            const flipped = button.getAttribute('aria-pressed') !== 'true';
            const title = button.closest('.badge-card').querySelector('.skill-name').textContent;
            button.setAttribute('aria-pressed', String(flipped));
            button.setAttribute('aria-label', `${title}: show ${flipped ? 'badge' : 'certificate'}`);
        });
    });
}

document.addEventListener('DOMContentLoaded', () => {
    renderProjects();
    renderBadges();

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const toggle = document.getElementById('nav-toggle');
    const menu = document.getElementById('nav-menu');
    const setMenu = open => {
        menu.classList.toggle('active', open);
        toggle.setAttribute('aria-expanded', String(open));
    };

    toggle.addEventListener('click', () => setMenu(!menu.classList.contains('active')));
    document.querySelectorAll('.nav-link').forEach(link => link.addEventListener('click', () => setMenu(false)));
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') setMenu(false);
    });

    const cards = document.querySelectorAll('.project-card');
    if (!reduceMotion && 'IntersectionObserver' in window) {
        const reveal = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    reveal.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

        cards.forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(16px)';
            card.style.transition = 'opacity 0.5s ease, transform 0.5s ease, border-color 0.25s ease';
            reveal.observe(card);
        });
    }

    const nav = document.querySelector('.navbar');
    const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const links = [...document.querySelectorAll('.nav-link')];
    if ('IntersectionObserver' in window) {
        const spy = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    links.forEach(link => link.classList.toggle('is-active', link.getAttribute('href') === '#' + entry.target.id));
                }
            });
        }, { rootMargin: '-40% 0px -55% 0px' });

        links.forEach(link => {
            const target = document.querySelector(link.getAttribute('href'));
            if (target) spy.observe(target);
        });
    }

    const form = document.getElementById('contact-form');
    form.addEventListener('submit', e => {
        e.preventDefault();
        const data = new FormData(form);
        const body = encodeURIComponent(`${data.get('message')}\n\nFrom: ${data.get('name')} (${data.get('email')})`);
        document.getElementById('form-note').textContent = 'Opening your email app...';
        window.location.href = `mailto:bensonngugi@proton.me?subject=${encodeURIComponent('Portfolio enquiry from ' + data.get('name'))}&body=${body}`;
    });

    const root = document.documentElement;
    const themeBtn = document.getElementById('theme-toggle');
    const paintTheme = () => {
        const isLight = root.dataset.theme === 'light';
        themeBtn.innerHTML = isLight ? '&#9790;' : '&#9728;';
        themeBtn.setAttribute('aria-label', isLight ? 'Switch to dark theme' : 'Switch to light theme');
    };
    paintTheme();

    themeBtn.addEventListener('click', () => {
        root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
        try {
            localStorage.setItem('theme', root.dataset.theme);
        } catch (e) {}
        paintTheme();
    });
});

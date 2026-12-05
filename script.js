
const menu = document.querySelector('#menu');
const links = document.querySelector('#links');

// Mobile navigation
function closeMenu() {
    links.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
}

menu.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
});

links.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', closeMenu);
});

document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
        closeMenu();
    }
});

// Automatic copyright year
document.querySelector('#year').textContent =
    new Date().getFullYear();

// Image loading
document.querySelectorAll('img').forEach(img => {
    const show = () => {
        if (img.naturalWidth > 0) {
            img.hidden = false;
        }
    };

    img.addEventListener('load', show);

    if (img.complete) {
        show();
    }
});

// Scroll reveal animations
if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.08
    });

    document.querySelectorAll('main section:not(.hero)')
        .forEach(section => {
            section.classList.add('reveal');
            observer.observe(section);
        });

    // Active navigation links
    const active = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                links.querySelectorAll('a').forEach(a => {
                    a.classList.toggle(
                        'active',
                        a.hash === '#' + entry.target.id
                    );
                });
            }
        });
    }, {
        rootMargin: '-20% 0px -55% 0px'
    });

    document.querySelectorAll('main section')
        .forEach(section => active.observe(section));
}

// Typing animation
const role = document.querySelector('#role');

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const phrases = [
        'BS Information Technology Student',
        'Aspiring Software Developer',
        'Creative Problem Solver'
    ];

    let i = 0;

    setInterval(() => {
        i = (i + 1) % phrases.length;

        const phrase = phrases[i];
        let n = 0;

        const timer = setInterval(() => {
            role.textContent = phrase.slice(0, ++n);

            if (n >= phrase.length) {
                clearInterval(timer);
            }
        }, 35);

    }, 4000);
}
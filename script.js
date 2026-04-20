document.addEventListener('DOMContentLoaded', () => {
    // ---- Theme Toggle ----
    const themeToggleBtn = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;
    const isDark = localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches);

    // Initial load
    if (isDark) {
        htmlElement.classList.add('dark');
        updateThemeIcon(true);
    } else {
        htmlElement.classList.remove('dark');
        updateThemeIcon(false);
    }

    themeToggleBtn?.addEventListener('click', () => {
        const currentlyDark = htmlElement.classList.contains('dark');
        if (currentlyDark) {
            htmlElement.classList.remove('dark');
            localStorage.theme = 'light';
            updateThemeIcon(false);
        } else {
            htmlElement.classList.add('dark');
            localStorage.theme = 'dark';
            updateThemeIcon(true);
        }
    });

    function updateThemeIcon(isDark) {
        const iconContainer = document.getElementById('theme-icon-container');
        if(!iconContainer) return;

        if (isDark) {
            // Sun icon for dark mode (to toggle to light)
            iconContainer.innerHTML = `<i data-lucide="sun" class="w-5 h-5 text-yellow-400"></i>`;
        } else {
            // Moon icon for light mode (to toggle to dark)
            iconContainer.innerHTML = `<i data-lucide="moon" class="w-5 h-5 text-slate-700"></i>`;
        }
        // Re-initialize Lucide icons internally updated
        if(window.lucide) {
            lucide.createIcons();
        }
    }

    // ---- Sticky Navbar & Scroll Spy ----
    const navbar = document.getElementById('navbar');
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        // Sticky logic
        if (window.scrollY > 20) {
            navbar.classList.add('shadow-md', 'glass');
            navbar.classList.replace('bg-white', 'bg-white/80');
            navbar.classList.replace('dark:bg-slate-900', 'dark:bg-slate-900/80');
        } else {
            navbar.classList.remove('shadow-md', 'glass');
            navbar.classList.replace('bg-white/80', 'bg-white');
            navbar.classList.replace('dark:bg-slate-900/80', 'dark:bg-slate-900');
        }

        // Scroll Spy logic
        let currentSectionId = '';
        const scrollY = window.scrollY;

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.offsetHeight;
            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('text-indigo-600', 'dark:text-indigo-400', 'font-semibold');
            link.classList.add('text-slate-600', 'dark:text-slate-300');
            
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('text-indigo-600', 'dark:text-indigo-400', 'font-semibold');
                link.classList.remove('text-slate-600', 'dark:text-slate-300');
            }
        });
    });

    // ---- Intersection Observer for fade-in animations ----
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.fade-in-section').forEach((el) => {
        observer.observe(el);
    });

    // Initialize lucide
    if(window.lucide) {
        lucide.createIcons();
    }
});

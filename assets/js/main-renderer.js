
import { Sidebar, Navbar, About, Resume, Portfolio, Blog, Contact } from './templates.js';
import { initializeInteractions } from './script.js';

async function initApp() {
    try {
        const response = await fetch('./data.json');
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();

        const appContainer = document.getElementById('app');
        if (!appContainer) {
            console.error('App container not found');
            return;
        }

        // Render Sidebar
        const sidebarHTML = Sidebar(data.personalInfo);

        // Render Main Content
        const mainContentHTML = `
      <div class="main-content">
        ${Navbar()}
        ${About(data)}
        ${Resume(data)}
        ${Portfolio(data)}
        ${Blog(data)}
        ${Contact()}
      </div>
    `;

        // Inject into DOM
        appContainer.innerHTML = `
      <main>
        ${sidebarHTML}
        ${mainContentHTML}
      </main>
    `;

        // Initialize interactions after DOM is ready
        initializeInteractions();

        // Lazy load implementation for images (re-implementing from index.html script)
        const lazyImages = document.querySelectorAll('img[loading="lazy"]');
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src || img.src;
                        img.classList.add('loaded');
                        imageObserver.unobserve(img);
                    }
                });
            });
            lazyImages.forEach(img => imageObserver.observe(img));
        } else {
            lazyImages.forEach(img => {
                img.src = img.dataset.src || img.src;
            });
        }

    } catch (error) {
        console.error('Failed to load data or render app:', error);
    }
}

document.addEventListener('DOMContentLoaded', initApp);

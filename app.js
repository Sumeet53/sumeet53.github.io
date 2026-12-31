// ==========================================
// 1. INSPECTION DETERRENTS
// ==========================================

// Disable right-click context menu
document.addEventListener('contextmenu', (e) => {
    e.preventDefault();
});

// Block common DevTools, View Source, and Save shortcuts
document.addEventListener('keydown', (e) => {
    const key = e.key ? e.key.toLowerCase() : '';
    const isCtrlOrCmd = e.ctrlKey || e.metaKey;

    // F12
    if (e.key === 'F12' || e.keyCode === 123) {
        e.preventDefault();
        return false;
    }

    // Ctrl+Shift+I / J / C (Windows/Linux) or Cmd+Option+I / J / C (macOS)
    if (isCtrlOrCmd && (e.shiftKey || e.altKey) && (key === 'i' || key === 'j' || key === 'c')) {
        e.preventDefault();
        return false;
    }

    // Ctrl+U / Cmd+U (View Source) & Ctrl+S / Cmd+S (Save Page)
    if (isCtrlOrCmd && (key === 'u' || key === 's')) {
        e.preventDefault();
        return false;
    }
});

// ==========================================
// 2. TAB SWITCHING LOGIC
// ==========================================
function showTab(tabId) {
    ['home', 'school-tasks', 'machine-track', 'paperfold'].forEach((id) => {
        const tab = document.getElementById(`tab-${id}`);
        const navBtn = document.getElementById(`nav-${id}`);
        if (tab) tab.classList.add('hidden');
        if (navBtn) navBtn.classList.remove('nav-btn-active');
    });

    const activeTab = document.getElementById(`tab-${tabId}`);
    const activeNavBtn = document.getElementById(`nav-${tabId}`);
    if (activeTab) activeTab.classList.remove('hidden');
    if (activeNavBtn) activeNavBtn.classList.add('nav-btn-active');

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ==========================================
// 3. INITIALIZATION & SCROLL ANIMATIONS
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    // Set dynamic copyright year
    const yearElem = document.getElementById('year');
    if (yearElem) {
        yearElem.textContent = new Date().getFullYear();
    }

    // Intersection Observer for smooth fade-in
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in-section').forEach((section) => {
        observer.observe(section);
    });
});

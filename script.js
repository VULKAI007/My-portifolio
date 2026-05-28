// --- LOGICA 1: TROCA DE TEMA (DARK / LIGHT) ---
const themeToggleBtn = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon');
const htmlElement = document.documentElement;

themeToggleBtn.addEventListener('click', () => {
    const currentTheme = htmlElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    htmlElement.setAttribute('data-theme', newTheme);
    
    // Altera os ícones de forma dinâmica (Sol / Lua)
    if (newTheme === 'light') {
        themeIcon.className = 'fas fa-sun';
    } else {
        themeIcon.className = 'fas fa-moon';
    }
});

// --- LOGICA 2: INTERAÇÃO DE CLIQUE NAS HABILIDADES ---
const skillCards = document.querySelectorAll('.skill-card');

skillCards.forEach(card => {
    card.addEventListener('click', () => {
        // Alterna a classe que abre o texto descritivo
        card.classList.toggle('active');
    });
});
/**
 * Wallison Cezar | Dev Web
 * Main JavaScript File
 */

document.addEventListener('DOMContentLoaded', () => {
    // Page load confirmation
    console.log('Site de Wallison Cezar carregado com sucesso!');
    
    // Atualiza dinamicamente o ano no rodapé
    const currentYearEl = document.getElementById('current-year');
    if (currentYearEl) {
        currentYearEl.textContent = new Date().getFullYear();
    }

    // Inicializa o carrossel de portfólio
    initPortfolioCarousel();
});

/**
 * Inicialização do Carrossel de Portfólio
 */
function initPortfolioCarousel() {
    const track = document.getElementById('portfolio-carousel');
    const prevBtn = document.getElementById('carousel-prev');
    const nextBtn = document.getElementById('carousel-next');
    const dots = document.querySelectorAll('#carousel-dots button');

    if (!track) return;

    const getScrollAmount = () => {
        const cards = track.querySelectorAll('& > div');
        if (cards.length >= 2) {
            return cards[1].offsetLeft - cards[0].offsetLeft;
        }
        return cards[0] ? cards[0].clientWidth + 28 : 450;
    };

    const updateDots = () => {
        const scrollPosition = track.scrollLeft;
        const cardWidth = getScrollAmount();
        const activeIndex = Math.round(scrollPosition / cardWidth);

        dots.forEach((dot, index) => {
            if (index === activeIndex) {
                dot.className = 'w-4 h-2.5 rounded-full bg-emerald-600 transition-all duration-300';
            } else {
                dot.className = 'w-2.5 h-2.5 rounded-full bg-slate-300 hover:bg-slate-400 transition-all duration-300';
            }
        });
    };

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            track.scrollBy({ left: -getScrollAmount(), behavior: 'smooth' });
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            track.scrollBy({ left: getScrollAmount(), behavior: 'smooth' });
        });
    }

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            const cardWidth = getScrollAmount();
            track.scrollTo({ left: index * cardWidth, behavior: 'smooth' });
        });
    });

    track.addEventListener('scroll', updateDots);

    // Auto-scroll automático contínuo
    let autoScrollTimer = null;

    const startAutoScroll = () => {
        if (autoScrollTimer) clearInterval(autoScrollTimer);
        autoScrollTimer = setInterval(() => {
            const maxScroll = track.scrollWidth - track.clientWidth;
            if (track.scrollLeft >= maxScroll - 15) {
                track.scrollTo({ left: 0, behavior: 'smooth' });
            } else {
                track.scrollBy({ left: getScrollAmount(), behavior: 'smooth' });
            }
        }, 3500);
    };

    const stopAutoScroll = () => {
        if (autoScrollTimer) clearInterval(autoScrollTimer);
    };

    startAutoScroll();

    track.addEventListener('mouseenter', stopAutoScroll);
    track.addEventListener('mouseleave', startAutoScroll);
    track.addEventListener('touchstart', stopAutoScroll, { passive: true });
    track.addEventListener('touchend', startAutoScroll);
}

/**
 * Alterna a visibilidade das respostas do FAQ
 * @param {HTMLElement} buttonElement - Botão clicado no FAQ
 */
function toggleFaq(buttonElement) {
    const answerDiv = buttonElement.nextElementSibling;
    const icon = buttonElement.querySelector('svg');
    
    if (answerDiv.classList.contains('hidden')) {
        answerDiv.classList.remove('hidden');
        icon.classList.add('rotate-180');
    } else {
        answerDiv.classList.add('hidden');
        icon.classList.remove('rotate-180');
    }
}

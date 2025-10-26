document.addEventListener('DOMContentLoaded', () => {
    // --- Smooth Scroll para links âncora ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault(); // Impede o comportamento padrão de salto
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                const headerOffset = 80; // Altura do header fixo
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });

                // Fecha o menu mobile após clicar em um link
                if (mainNav.classList.contains('active')) {
                    mainNav.classList.remove('active');
                    navToggle.querySelector('i').classList.remove('fa-times');
                    navToggle.querySelector('i').classList.add('fa-bars');
                }
            }
        });
    });

    // --- Menu Mobile (Hamburger) ---
    const navToggle = document.querySelector('.nav-toggle');
    const mainNav = document.getElementById('main-nav');

    if (navToggle && mainNav) {
        navToggle.addEventListener('click', () => {
            mainNav.classList.toggle('active');
            // Troca o ícone do hamburguer para 'x'
            navToggle.querySelector('i').classList.toggle('fa-bars');
            navToggle.querySelector('i').classList.toggle('fa-times');
        });
    }

    // --- Animações de Elementos ao Scroll (Fade-in) ---
    const faders = document.querySelectorAll('.fade-in, .fade-in-up, .fade-in-left, .fade-in-right');

    const appearOptions = {
        threshold: 0.2, // O item aparece quando 20% dele está visível
        rootMargin: "0px 0px -50px 0px" // Para que comece a animar um pouco antes de chegar no topo
    };

    const appearOnScroll = new IntersectionObserver(function(entries, appearOnScroll) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('visible');
                appearOnScroll.unobserve(entry.target); // Para animar apenas uma vez
            }
        });
    }, appearOptions);

    faders.forEach(fader => {
        appearOnScroll.observe(fader);
    });

    // --- Atualização Dinâmica do Ano no Footer ---
    const currentYearSpan = document.getElementById('current-year');
    if (currentYearSpan) {
        currentYearSpan.textContent = new Date().getFullYear();
    }

    // --- Simulação de Envio de Formulário Newsletter (Front-end apenas) ---
    const newsletterForm = document.getElementById('newsletter-form');
    const newsletterMessage = document.getElementById('newsletter-message');

    if (newsletterForm && newsletterMessage) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault(); // Impede o envio real do formulário

            const emailInput = this.querySelector('input[type="email"]');
            
            // Simula um envio bem-sucedido ou com erro
            newsletterMessage.textContent = 'Cadastrando seu e-mail...';
            newsletterMessage.style.color = '#fff'; // Cor para fundo escuro

            setTimeout(() => {
                if (emailInput.value.includes('@')) { // Validação simples
                    newsletterMessage.textContent = '🎉 E-mail cadastrado com sucesso! Em breve você receberá nossas novidades.';
                    newsletterMessage.style.color = '#25d366'; // Verde de sucesso
                    emailInput.value = ''; // Limpa o campo
                } else {
                    newsletterMessage.textContent = 'Por favor, insira um e-mail válido.';
                    newsletterMessage.style.color = '#E74C3C'; // Vermelho de erro
                }
            }, 1500); // Simula um tempo de carregamento
        });
    }

    // --- Mudança de cor do Header no Scroll (Opcional) ---
    const header = document.querySelector('.main-header');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) { // Mude 50px para o valor desejado
                header.style.backgroundColor = 'rgba(0, 0, 0, 0.98)'; // Cor preta com 98% de opacidade
                header.style.boxShadow = '0 2px 15px rgba(0,0,0,0.3)';
            } else {
                header.style.backgroundColor = 'rgba(0, 0, 0, 0.95)'; // Cor preta com 95% de opacidade
                header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
            }
        });
    }

});
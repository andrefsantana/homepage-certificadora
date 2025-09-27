// Efeito de rolagem (fixar menu)
window.addEventListener('scroll', function() {
    const menuBar = document.querySelector('.menu-bar');
    const isDesktop = window.innerWidth > 768; // Apenas desktop

    if (window.scrollY > 100) {
        if (isDesktop) {
            menuBar.classList.add('fixed');
        }
    } else {
        menuBar.classList.remove('fixed');
    }
});

// Abrir/fechar o menu mobile
window.onload = function() {
    // Seleciona os elementos principais uma única vez para melhor performance
    const menuMobileIcon = document.querySelector(".menuMobile");
    const navMenu = document.querySelector(".menu nav ul");

    // Mantém sua lógica original para abrir/fechar o menu com o ícone
    menuMobileIcon.addEventListener("click", function() {
        if (navMenu.style.display == 'flex') {
            navMenu.style.display = 'none';
        } else {
            navMenu.style.display = 'flex';
        }
    });

    // Seleciona todos os itens (links) do menu
    const menuItems = document.querySelectorAll(".menu nav ul li a");

    // Adiciona um "escutador de clique" para cada item do menu
    menuItems.forEach(function(item) {
        item.addEventListener("click", function() {
            if (window.innerWidth <= 768) {
                navMenu.style.display = 'none';
            }
        });
    });
};

const btnTopo = document.getElementById("btnTopo");

// Quando o usuário rolar 200px para baixo, mostra o botão
window.addEventListener("scroll", () => {
    if (window.scrollY > 200) {
        btnTopo.style.display = "block";
    } else {
        btnTopo.style.display = "none";
    }
});

// Ao clicar, sobe suavemente ao topo
btnTopo.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// Banner rotativo
document.addEventListener('DOMContentLoaded', function () {
    const banner = document.getElementById('banner');
    const slider = document.querySelector('.banner-slider');
    const slides = document.querySelectorAll('.banner-slide');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const pauseBtn = document.getElementById('pauseBtn');

    const totalSlides = slides.length;
    let currentIndex = 0;
    let isPaused = false;
    let autoplayInterval;

    // Função para mover para um slide específico
    function goToSlide(index) {
        // Normaliza o índice para o carrossel infinito
        if (index < 0) {
            index = totalSlides - 1;
        } else if (index >= totalSlides) {
            index = 0;
        }
        currentIndex = index;
        slider.style.transform = `translateX(-${currentIndex * 100 / totalSlides}%)`;
    }

    // Funções para slide anterior e próximo
    function nextSlide() {
        goToSlide(currentIndex + 1);
    }

    function prevSlide() {
        goToSlide(currentIndex - 1);
    }
    
    // Função para pausar/retomar o carrossel
    function togglePlayPause() {
        isPaused = !isPaused;
        if (isPaused) {
            clearInterval(autoplayInterval);
            pauseBtn.innerHTML = '&#9658;'; // Ícone de "Play"
            pauseBtn.setAttribute('aria-label', 'Retomar');
        } else {
            startAutoplay();
            pauseBtn.innerHTML = '❚❚'; // Ícone de "Pause"
            pauseBtn.setAttribute('aria-label', 'Pausar');
        }
    }

    // Função para iniciar a rotação automática
    function startAutoplay() {
        // Limpa qualquer intervalo anterior para evitar múltiplos timers
        clearInterval(autoplayInterval);
        // Troca de slide a cada 5 segundos (5000 ms)
        autoplayInterval = setInterval(nextSlide, 5000);
    }

    // Função para resetar e iniciar o autoplay (usado após clique manual)
    function resetAutoplay() {
        if (!isPaused) {
            startAutoplay();
        }
    }


    // Mostrar controles ao clicar no banner
    banner.addEventListener('click', function() {
        banner.classList.add('controls-visible');
        // Ao clicar no banner, não queremos que o clique se propague para os botões.
        // O restante dos cliques será nos botões específicos.
    }, { once: true }); // A opção 'once: true' faz este evento rodar apenas uma vez.

    // Navegação pelas setas
    nextBtn.addEventListener('click', function (e) {
        e.stopPropagation(); // Impede que o clique na seta seja interpretado como um clique no banner
        nextSlide();
        resetAutoplay();
    });

    prevBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        prevSlide();
        resetAutoplay();
    });

    // Botão de Pause/Play
    pauseBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        togglePlayPause();
    });

    // Inicia o carrossel assim que a página carrega
    startAutoplay();
});
//ENVIO EMAIL
document.getElementById('form-contato').addEventListener('submit', function(e) {
    e.preventDefault(); // Evita reload da página
    let form = this;
    let msg = document.getElementById('msg-status');
    msg.innerHTML = 'Enviando...';
    msg.style.color = '#555';

    fetch('enviar-email.php', {
        method: 'POST',
        body: new FormData(form)
    })
    .then(res => res.json())
    .then(data => {
        msg.innerHTML = data.mensagem;
        msg.style.color = data.sucesso ? 'green' : 'red';
        if (data.sucesso) form.reset();
    })
    .catch(() => {
        msg.innerHTML = 'Erro inesperado ao enviar. Tente novamente.';
        msg.style.color = 'red';
    });
});
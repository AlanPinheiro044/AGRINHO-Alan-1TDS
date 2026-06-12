// Agro Forte 2.0

console.log("🌾 Agro Forte 2.0 carregado com sucesso!");

document.addEventListener("DOMContentLoaded", () => {
    
    // Navegação suave
    document.querySelectorAll('nav a').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();

            const destino = document.querySelector(
                this.getAttribute('href')
            );

            if(destino){
                destino.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Efeito ao passar o mouse nos cards
    const cards = document.querySelectorAll('.card');

    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-5px)';
            card.style.transition = '0.3s';
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0)';
        });
    });

    console.log("✅ Sistema iniciado");
});

// Função futura para estatísticas
function atualizarEstatisticas() {
    console.log("📊 Estatísticas atualizadas");
}

// Função futura para modo escuro
function alternarModoEscuro() {
    document.body.classList.toggle("dark-mode");
}

/*
Autoria: Desenvolvido por Manus em colaboração com o Usuário.
*/

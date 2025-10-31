document.addEventListener('DOMContentLoaded', () => {
    const logoContainer = document.getElementById('logo-container');
    const matutoText = document.querySelector('.matuto');
    const motoPecasText = document.querySelector('.moto-pecas');

    // Adiciona uma pequena animação de "pop" ao carregar
    logoContainer.style.opacity = 0;
    logoContainer.style.transform = 'scale(0.8)';
    setTimeout(() => {
        logoContainer.style.transition = 'opacity 1s ease-out, transform 1s ease-out';
        logoContainer.style.opacity = 1;
        logoContainer.style.transform = 'scale(1)';
    }, 100);

    // Efeito de destaque ao passar o mouse
    logoContainer.addEventListener('mouseenter', () => {
        matutoText.style.color = 'var(--color-automotive)';
        motoPecasText.style.boxShadow = '0 0 10px var(--color-accent)';
    });

    logoContainer.addEventListener('mouseleave', () => {
        matutoText.style.color = 'var(--color-rustic)';
        motoPecasText.style.boxShadow = 'none';
    });

    // O JavaScript pode ser expandido para interações mais complexas
    // como um som de motor ao clicar, ou uma rotação 3D mais elaborada.
});

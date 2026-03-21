// scroll suavee

document.querySelectorAll('.links a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();

        const destino = this.getAttribute('href');
        const elemento = document.querySelector(destino);

        if (elemento) {
            elemento.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});
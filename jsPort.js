// scroll suavee
var links = document.querySelectorAll('.links a');

for (var i = 0; i < links.length; i++) {
    links[i].addEventListener('click', function(e) {
        e.preventDefault();
        var destino = this.getAttribute('href');
        var elemento = document.querySelector(destino);
        elemento.scrollIntoView({ behavior: 'smooth' });
    });
}

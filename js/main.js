var btnMenu = document.querySelector('.btn-menu');
var menu = document.querySelector('.menu');
var linksMenu = document.querySelectorAll('.menu a');
var btnTop = document.getElementById('btnTop');

var items = document.querySelectorAll('.carrusel-item');
var btnPrev = document.querySelector('.carrusel-btn.prev');
var btnNext = document.querySelector('.carrusel-btn.next');
var indiceActual = 0;
var carruselContenedor = document.querySelector('.carrusel-contenedor');

var textoCarrusel = document.getElementById('texto-carrusel');
var indicadores = document.querySelectorAll('.indicador');
var startX = 0;

btnMenu.addEventListener('click', function (e) {
    e.stopPropagation();
    menu.classList.toggle('activo'); 
});

menu.addEventListener('click', function(e){
    e.stopPropagation();
});

linksMenu.forEach(function(link) {
    link.addEventListener('click', function(e) {
        e.preventDefault();

        var seccionID = this.getAttribute('href');
        var seccion = document.querySelector(seccionID);
        var posicion = seccion.offsetTop;

        window.scrollTo({
            top: posicion,
            behavior: 'smooth'
        });

        menu.classList.remove('activo');
    });
});

window.addEventListener('scroll', function(){
    menu.classList.remove('activo');
});

document.addEventListener('click', function (e) {
    menu.classList.remove('activo');
});

window.addEventListener('scroll', function (){
    if (this.window.scrollY > 300) {
        btnTop.classList.add('activo');
    } else {
        btnTop.classList.remove('activo');
    }
});

btnTop.addEventListener('click', function (){
    window.scrollTo({
        top:0,
        behavior: 'smooth'
    });
});

btnNext.addEventListener('click', function(){
    indiceActual++;

    if (indiceActual >= items.length) {
        indiceActual = 0;
    }

    mostrarSlide(indiceActual);
});

mostrarSlide(indiceActual);
actualizarIndicadores();

btnPrev.addEventListener('click', function(){
    indiceActual--;

    if (indiceActual < 0) {
        indiceActual = items.length - 1;
    }

    mostrarSlide(indiceActual);
});

var intervalo = setInterval(function(){
    indiceActual ++;

    if (indiceActual >= items.length) {
        indiceActual = 0;
    }

    mostrarSlide(indiceActual);
}, 3000);

function mostrarSlide(indice) {

    if (indice >= items.length){
        indiceActual = 0;
    }

    if (indice < 0){
        indiceActual = items.length - 1;
    }

    items.forEach(function(item){
        item.classList.remove('activo');
    });

    items[indiceActual].classList.add('activo');

    actualizarIndicadores();
};

carruselContenedor.addEventListener('mouseenter', function(){
    clearInterval(intervalo);
});

carruselContenedor.addEventListener('mouseleave', function(){
    intervalo = setInterval(function(){
        indiceActual++;
        mostrarSlide(indiceActual);
    }, 3000);
});

function actualizarIndicadores() {
    indicadores.forEach(function(ind,i){
        ind.classList.toggle('activo', i === indiceActual);
    });
};

items.forEach(function(_,i){
    indicadores[i].addEventListener('click', function(){
        indiceActual = i;
        mostrarSlide(indiceActual);
        actualizarIndicadores();
    });
});

carruselContenedor.addEventListener('touchstart', function(e){
    startX = e.touches[0].clientX;
});

carruselContenedor.addEventListener('touchend', function(e){
    var endX = e.changedTouches[0].clientX;
    if (startX - endX > 50) btnNext.click();
    if (endX - startX > 50) btnPrev.click();
})


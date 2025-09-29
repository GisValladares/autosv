// Inicializar todos los Swipers
document.addEventListener('DOMContentLoaded', function() {
    // Configuración para desktop
    const swiperConfig = {
        slidesPerView: 3,
        spaceBetween: 30,
        loop: true,
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        breakpoints: {
            0: {
                slidesPerView: 1
            },
            520: {
                slidesPerView: 2
            },
            950: {
                slidesPerView: 3
            }
        }
    };
    
    // Inicializar todos los Swipers
    const swipers = document.querySelectorAll('.mySwiper');
    swipers.forEach(swiper => {
        new Swiper(swiper, swiperConfig);
    });

    // Inicializar el carrito después de que el DOM esté listo
    cargarEventListeners();
});

// /////////////////////////////
// //////////CARRITO///////////
// ////////////////////////////

const lista = document.querySelector('#lista-carrito tbody');
const vaciarCarritoBtn = document.getElementById('vaciar-carrito');

function cargarEventListeners(){
    // Agregar event listeners a TODAS las secciones que empiecen con "lista-"
    const secciones = document.querySelectorAll('[id^="lista-"]');
    secciones.forEach(seccion => {
        seccion.addEventListener('click', comprarElemento);
    });
    
    // También agregar al section con id="lista" original (Ford)
    const seccionFord = document.getElementById('lista');
    if(seccionFord) {
        seccionFord.addEventListener('click', comprarElemento);
    }
    
    if(carrito) {
        carrito.addEventListener('click', eliminarElemento);
    }
    
    if(vaciarCarritoBtn) {
        vaciarCarritoBtn.addEventListener('click', vaciarCarrito);
    }

    leerLocalStorage();
}

function comprarElemento(e){
    e.preventDefault();
    if(e.target.classList.contains('agregar-carrito')){
        const elemento = e.target.closest('.ford, .kia, .toyota');
        if(elemento) {
            leerDatosElemento(elemento);
        }
    }
}

function leerDatosElemento(elemento){
    const infoElemento = {
        imagen: elemento.querySelector('img').src,
        titulo: elemento.querySelector('h3').textContent,
        precio: elemento.querySelector('.precio').textContent,
        id: elemento.querySelector('a').getAttribute('data-id')
    };

    insertarCarrito(infoElemento);
}

function insertarCarrito(elemento){
    if(!lista) return;
    
    const row = document.createElement('tr');
    row.innerHTML = `
        <td>
            <img src="${elemento.imagen}" width=100>
        </td>
        <td>
            ${elemento.titulo}
        </td>
        <td>
            ${elemento.precio}
        </td>
        <td>
            <a href="#" class="borrar" data-id="${elemento.id}">X</a>
        </td>
    `;
    lista.appendChild(row);
    guardarElementoLocalStorage(elemento);
}

function eliminarElemento(e){
    e.preventDefault();
    
    if(e.target.classList.contains('borrar')){
        e.target.closest('tr').remove();
        const elementoId = e.target.getAttribute('data-id');
        eliminarElementoLocalStorage(elementoId);
    }
}

function vaciarCarrito(){
    if(!lista) return;
    
    while(lista.firstChild){
        lista.removeChild(lista.firstChild);
    }
    vaciarLocalStorage();
    return false;
}

function guardarElementoLocalStorage(elemento){
    let elementos = obtenerElementosLocalStorage();
    
    // VERIFICAR si el elemento ya existe para evitar duplicados
    const existe = elementos.find(item => item.id === elemento.id);
    if(!existe) {
        elementos.push(elemento);
        localStorage.setItem('elementos', JSON.stringify(elementos));
    }
}

// FUNCIONES PARA LOCALSTORAGE
function obtenerElementosLocalStorage() {
    let elementosLS = JSON.parse(localStorage.getItem('elementos')) || [];
    return elementosLS;
}

function leerLocalStorage() {
    // LIMPIAR el carrito antes de cargar los datos
    if(lista) {
        while(lista.firstChild){
            lista.removeChild(lista.firstChild);
        }
    }
    
    let elementosLS = obtenerElementosLocalStorage();
    elementosLS.forEach(function(elemento) {
        insertarCarrito(elemento);
    });
}

function eliminarElementoLocalStorage(id) {
    let elementosLS = obtenerElementosLocalStorage();
    elementosLS = elementosLS.filter(function(elemento) {
        return elemento.id !== id;
    });
    localStorage.setItem('elementos', JSON.stringify(elementosLS));
}

function vaciarLocalStorage() {
    localStorage.removeItem('elementos');
}
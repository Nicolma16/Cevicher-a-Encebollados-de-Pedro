// --- SECCIÓN 1: Lógica de Navegación
document.addEventListener('DOMContentLoaded', function() {
    
    function cambiarSeccion(seccionId) {
        // 1. Quitar la clase 'activa' a TODAS las secciones
        document.querySelectorAll('.contenido-seccion').forEach(s => {
            s.classList.remove('activa');
        });

        // 2. Poner la clase 'activa' SOLO a la elegida
        document.getElementById(seccionId).classList.add('activa');
        
        // 3. Manejo de clase 'active' en los links (subrayado)
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
    }

    // Escuchadores
    document.getElementById('link-menu').addEventListener('click', function(e) {
        e.preventDefault();
        cambiarSeccion('menu');
        this.classList.add('active');
    });

    document.getElementById('link-promociones').addEventListener('click', function(e) {
        e.preventDefault();
        cambiarSeccion('promociones');
        this.classList.add('active');
    });
});

// --- SECCIÓN 2: Lógica de Filtros del Menú ---
function filtrar(categoria) {
    // 1. Ocultar/Mostrar tarjetas
    const tarjetas = document.querySelectorAll('.producto-card');
    tarjetas.forEach(tarjeta => {
        if (categoria === 'todos' || tarjeta.classList.contains(categoria)) {
            tarjeta.style.display = 'flex'; // O 'block', según tu diseño
        } else {
            tarjeta.style.display = 'none';
        }
    });

    // 2. Cambiar estilo del botón activo
    const botones = document.querySelectorAll('.filtro-btn');
    botones.forEach(btn => {
        btn.classList.remove('active');
        if (btn.innerText.toLowerCase() === categoria) {
            btn.classList.add('active');
        }
    });
}
// Inicia animaciones AOS
AOS.init({
  duration: 1000,
  once: true
});

// Navbar que cambia con el scroll
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Formulario simple con alerta
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contactForm');
  form.addEventListener('submit', e => {
    e.preventDefault();
    alert('Gracias por contactarte con nosotros. ¡Te responderemos pronto!');
    form.reset();
  });
});

// Comentarios de usuarios (solo en el navegador)
document.addEventListener('DOMContentLoaded', () => {
  const comentarioForm = document.getElementById('comentarioForm');
  const listaComentarios = document.getElementById('listaComentarios');
  if (comentarioForm) {
    comentarioForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const nombre = document.getElementById('nombreComentario').value.trim();
      const comentario = document.getElementById('comentario').value.trim();
      if (nombre && comentario) {
        const fecha = new Date();
        const opciones = { 
          year: 'numeric', 
          month: '2-digit', 
          day: '2-digit', 
          hour: '2-digit', 
          minute: '2-digit',
          second: '2-digit'
        };
        const fechaFormateada = fecha.toLocaleString('es-AR', opciones);

        // Comentario con visual atractivo tipo "card"
        const nuevoComentario = document.createElement('div');
        nuevoComentario.className = 'comentario-card mb-3 p-3 rounded shadow-sm border-start border-4 border-danger';
        nuevoComentario.innerHTML = `
          <div class="d-flex align-items-center mb-2">
            <div class="bg-danger text-white rounded-circle d-flex justify-content-center align-items-center me-2" style="width:40px; height:40px; font-weight:bold; font-size:1.2em;">
              ${nombre.charAt(0).toUpperCase()}
            </div>
            <div>
              <span class="fw-bold">${nombre}</span>
              <span class="text-muted ms-2" style="font-size:0.9em;">${fechaFormateada}</span>
            </div>
          </div>
          <div class="text-secondary" style="font-size:1.1em;">${comentario}</div>
        `;
        listaComentarios.prepend(nuevoComentario);
        comentarioForm.reset();
      }
    });
  }
});

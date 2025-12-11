// ============================================
// SECCIÓN: MODO OSCURO/CLARO
// ============================================
const toggleDarkModeButton = document.getElementById("toggleDarkMode");
const body = document.body;
const sunIcon = '<i class="ri-sun-line"></i>';
const moonIcon = '<i class="ri-moon-line"></i>';

// Comprobar el estado guardado del modo oscuro en el localStorage
if (localStorage.getItem("darkMode") === "enabled") {
  body.classList.add("dark-mode");
  toggleDarkModeButton.innerHTML = moonIcon;
}

toggleDarkModeButton.addEventListener("click", () => {
  body.classList.toggle("dark-mode");

  // Guardar el estado del modo oscuro en el localStorage
  if (body.classList.contains("dark-mode")) {
    localStorage.setItem("darkMode", "enabled");
    toggleDarkModeButton.innerHTML = moonIcon;
  } else {
    localStorage.setItem("darkMode", "disabled");
    toggleDarkModeButton.innerHTML = sunIcon;
  }
});

// ============================================
// SECCIÓN: CERRAR SESIÓN
// ============================================
document.getElementById("logoutButton").addEventListener("click", () => {
  const confirmation = confirm("¿Estás seguro de que quieres cerrar sesión?");
  if (confirmation) {
    window.location.href = "index.html";
  }
});

// ============================================
// SECCIÓN: NAVEGACIÓN ENTRE SECCIONES
// ============================================
const links = document.querySelectorAll(".sidebar nav ul li a");
const sections = document.querySelectorAll(".content-section");

links.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const targetId = link.getAttribute("href").substring(1);

    // Oculta todas las secciones
    sections.forEach((section) => {
      section.classList.remove("active");
    });

    // Muestra la sección seleccionada
    document.getElementById(targetId).classList.add("active");

    // Marca el enlace como activo
    links.forEach((l) => l.classList.remove("active"));
    link.classList.add("active");
  });
});

// ============================================
// SECCIÓN: MOSTRAR/OCULTAR SIDEBAR
// ============================================
const sidebarToggle = document.getElementById("sidebarToggle");
const sidebar = document.querySelector(".sidebar");

sidebarToggle.addEventListener("click", () => {
  sidebar.classList.toggle("active");
});

// ============================================
// SECCIÓN: CÁLCULO DE TIEMPO DESDE CUMPLEAÑOS
// ============================================
window.addEventListener("load", () => {
  // CAMBIO: Ahora usa birthdayDate en lugar de anniversaryDate
  const birthdayDate = localStorage.getItem("birthdayDate");

  if (birthdayDate) {
    const birthday = new Date(birthdayDate);
    const today = new Date();

    // Calcular la diferencia en años, meses y días
    let years = today.getFullYear() - birthday.getFullYear();
    let months = today.getMonth() - birthday.getMonth();
    let days = today.getDate() - birthday.getDate();

    // Si el mes actual es anterior al mes de cumpleaños, restamos 1 año
    if (months < 0) {
      years--;
      months += 12;
    }

    // Si el día actual es anterior al día de cumpleaños, restamos 1 mes
    if (days < 0) {
      months--;
      const lastMonth = new Date(today.getFullYear(), today.getMonth(), 0);
      days += lastMonth.getDate();
    }

    // Función para manejar singular o plural
    const yearText = years === 1 ? "año" : "años";
    const monthText = months === 1 ? "mes" : "meses";
    const dayText = days === 1 ? "día" : "días";

    // Mostrar el número de años en el dashboard
    document.getElementById(
      "daysCount"
    ).innerText = `¡Feliz Cumpleaños! Hoy cumples ${years} ${yearText}. Eres una persona increíble y espero que este día esté lleno de amor, alegría y sorpresas maravillosas. ¡Te deseo lo mejor! 🎉🎂❤️`;
  }
});

// ============================================
// SECCIÓN: CORAZONES FLOTANTES (PARTICLES.JS)
// ============================================
// Eliminar corazones morados y usar solo ROJOS y NEGROS
particlesJS("particles-js", {
  particles: {
    number: {
      value: 20, // Número de partículas (corazones)
      density: {
        enable: true,
        value_area: 800,
      },
    },
    // SOLO COLORES ROJOS Y NEGROS
    color: {
      value: ["#dc143c", "#ff0000", "#8b0000", "#000000", "#c41e3a", "#b22222"]
    },
    shape: {
      type: "circle", // Usamos círculos porque particles.js no tiene forma "heart" nativa
      stroke: {
        width: 0,
        color: "#000000"
      }
    },
    opacity: {
      value: 0.7,
      random: true,
      anim: {
        enable: true,
        speed: 1,
        opacity_min: 0.2,
        sync: false
      }
    },
    size: {
      value: 8,
      random: true,
      anim: {
        enable: true,
        speed: 2,
        size_min: 4,
        sync: false
      }
    },
    line_linked: {
      enable: false // Sin líneas entre partículas
    },
    move: {
      enable: true,
      speed: 2, // Velocidad de caída
      direction: "bottom", // Dirección hacia abajo
      random: true,
      straight: false,
      out_mode: "out",
      bounce: false
    }
  },
  interactivity: {
    detect_on: "canvas",
    events: {
      onhover: {
        enable: false,
      },
      onclick: {
        enable: false,
      },
      resize: true
    }
  },
  retina_detect: true
});

// Crear corazones HTML adicionales con emoji ❤ en rojo y negro
function createDashboardHeart() {
    const heart = document.createElement('div');
    heart.style.position = 'fixed';
    heart.style.top = '-50px';
    heart.style.zIndex = '9999';
    heart.style.pointerEvents = 'none';
    heart.style.fontSize = (Math.random() * 15 + 15) + 'px';
    
    // SOLO COLORES ROJOS Y NEGROS
    const colors = ['#dc143c', '#ff0000', '#8b0000', '#000000', '#c41e3a', '#b22222'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    
    heart.innerHTML = '❤';
    heart.style.color = randomColor;
    heart.style.left = `${Math.random() * 100}vw`;
    heart.style.animation = `fallHeart ${Math.random() * 5 + 4}s linear forwards`;
    heart.style.opacity = '0.8';

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 9000);
}

// Crear corazones cada 400ms
setInterval(createDashboardHeart, 400);

// Añadir animación CSS si no existe
if (!document.getElementById('heart-animation-style')) {
    const style = document.createElement('style');
    style.id = 'heart-animation-style';
    style.textContent = `
        @keyframes fallHeart {
            to {
                top: 100vh;
                transform: translateX(${Math.random() * 100 - 50}px) rotate(360deg);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

// ============================================
// SECCIÓN: MENSAJES ESPECIALES
// ============================================
const mensajes = [
 "Feliz cumpleaños a quien hace que mi mundo brille más cada día. 💖",
"Hoy celebramos tu vida… y también todas las razones por las que me encantas. 🌟",
"Eres el regalo más lindo que la vida me ha dado. 🎁",
"Que tu cumpleaños sea tan especial como tú eres para mí. 🌹",
"Gracias por existir y hacer que cada momento a tu lado sea mágico. ✨",
"Feliz cumpleaños a la persona que hace latir más rápido mi corazón. 💓",
"Hoy es tu día… y yo solo quiero estar cerca de ti. 😊",
"Mi deseo de cumpleaños es simple: verte sonreír siempre. 🎉",
"Que este año te traiga tanto amor como el que tú inspiras. 💕",
"Feliz cumpleaños… y que no se te olvide que alguien piensa en ti hoy más que nunca. 😉"

];

const mensajeTexto = document.getElementById("mensaje-texto");
const nuevoMensajeBtn = document.getElementById("nuevo-mensaje-btn");

function mostrarMensajeAleatorio() {
    const mensajeAleatorio = mensajes[Math.floor(Math.random() * mensajes.length)];
    mensajeTexto.textContent = mensajeAleatorio;
}

// Mostrar un mensaje aleatorio al cargar la página
mostrarMensajeAleatorio();

// Cambiar mensaje al hacer clic en el botón
nuevoMensajeBtn.addEventListener("click", mostrarMensajeAleatorio);

// ============================================
// SECCIÓN: REPRODUCTOR DE AUDIO
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const audio = document.getElementById('audio');
    const playBtn = document.getElementById('playBtn');
    const pauseBtn = document.getElementById('pauseBtn');
    const volumeControl = document.getElementById('volumeControl');

    if (audio && playBtn && pauseBtn && volumeControl) {
        playBtn.addEventListener('click', function() {
            audio.play();
        });

        pauseBtn.addEventListener('click', function() {
            audio.pause();
        });

        volumeControl.addEventListener('input', function() {
            audio.volume = volumeControl.value;
        });
    }
});

// ============================================
// SECCIÓN: PLAYLIST DE CANCIONES
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const audioPlayer = document.getElementById('audio-player');
    const playlistItems = document.querySelectorAll('.playlist ul li');

    if (audioPlayer && playlistItems.length > 0) {
        playlistItems.forEach(item => {
            item.addEventListener('click', function() {
                const src = this.getAttribute('data-src');
                audioPlayer.src = src;
                audioPlayer.play();
            });
        });
    }
});

// ============================================
// SECCIÓN: SORPRESAS
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const sorpresaBtn = document.getElementById('sorpresa-btn');
    const sorpresaContent = document.getElementById('sorpresa-content');
    
    if (sorpresaBtn && sorpresaContent) {
        sorpresaBtn.addEventListener('click', function() {
            sorpresaContent.classList.toggle('hidden');
        });
    }
});
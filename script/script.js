
// ============================================
// SECCIÓN: MODO OSCURO/CLARO
// ============================================
const toggleDarkModeButton = document.getElementById('toggleDarkMode');
const body = document.body;
const sunIcon = '<i class="ri-sun-line"></i>';
const moonIcon = '<i class="ri-moon-line"></i>';

// Comprobar el estado guardado del modo oscuro en el localStorage
if (localStorage.getItem('darkMode') === 'enabled') {
    body.classList.add('dark-mode');
    toggleDarkModeButton.innerHTML = moonIcon;
}

toggleDarkModeButton.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    
    // Guardar el estado del modo oscuro en el localStorage
    if (body.classList.contains('dark-mode')) {
        localStorage.setItem('darkMode', 'enabled');
        toggleDarkModeButton.innerHTML = moonIcon;
    } else {
        localStorage.setItem('darkMode', 'disabled');
        toggleDarkModeButton.innerHTML = sunIcon;
    }
});

// ============================================
// SECCIÓN: VALIDACIÓN DEL FORMULARIO
// ============================================
document.getElementById("loginForm").addEventListener("submit", function (e) {
    e.preventDefault();
    // CAMBIO: Ahora usa birthdayDate en lugar de anniversaryDate
    const birthdayDate = document.getElementById("birthdayDate").value;
    
    
    if (birthdayDate === "2007-12-10") {
        
        localStorage.setItem("birthdayDate", birthdayDate);
        window.location.href = "dashboard.html";
    } else {
        document.getElementById("errorMessage").classList.remove("hidden");
    }
});


function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    
    // NUEVO: Colores rojos y negros alternados
    const colors = ['#dc143c', '#ff1744', '#8b0000', '#000000', '#c41e3a', '#ff0000'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    
    heart.innerHTML = '❤';
    heart.style.color = randomColor;
    heart.style.fontSize = Math.random() * 20 + 25 + 'px';
    
    // Posicionamos el corazón de forma aleatoria en la parte superior
    heart.style.left = `${Math.random() * 100}vw`;  // Aleatorio en el eje X
    heart.style.animationDuration = `${Math.random() * 5 + 3}s`;  // Duración aleatoria de la animación

    document.body.appendChild(heart);

    // Eliminamos el corazón después de que se haya animado
    setTimeout(() => {
        heart.remove();
    }, 8000);
}

// Crear corazones de forma continua
setInterval(createHeart, 300);

// ============================================
// SECCIÓN: TOUR GUIADO (DRIVER.JS)
// ============================================
document.addEventListener('DOMContentLoaded', function () {
    // Verifica si Driver.js está cargado
    if (typeof window.driver === 'undefined' || typeof window.driver.js === 'undefined') {
        console.error('Driver.js no está cargado. Verifica la red o el CDN.');
        return;
    }

    console.log('Driver.js está listo para usarse.');

    // Verifica si el usuario ya ha visto el tour
    if (localStorage.getItem('tourVisto') === 'true') {
        console.log('El usuario ya ha visto el tour.');
        return; // No mostrar el tour si ya lo ha visto
    }

    const driver = window.driver.js.driver;

    const driverObj = driver({
        showProgress: true,
        showButtons: ['next', 'previous'],
        steps: [
            {
                element: '#toggleDarkMode',
                popover: {
                    title: 'Modo Oscuro/Claro',
                    description: 'Haz clic aquí para cambiar entre el modo oscuro y claro.',
                    side: 'bottom',
                    align: 'center'
                }
            },
            {
                // CAMBIO: Ahora apunta a birthdayDate
                element: '#birthdayDate',
                popover: {
                    title: 'Fecha de Cumpleaños',
                    description: 'Ingresa tu fecha de cumpleaños en este campo.',
                    side: 'top',
                    align: 'center'
                }
            },
            {
                element: '#loginForm button',
                popover: {
                    title: 'Ingresar',
                    description: 'Haz clic aquí para enviar el formulario y continuar.',
                    side: 'top',
                    align: 'center'
                }
            }
        ]
    });

    console.log('Pasos del tour definidos.');

    // Iniciar el tour automáticamente cuando la página se carga
    driverObj.drive();
    console.log('Tour iniciado.');

    // Marcar que el usuario ha visto el tour
    localStorage.setItem('tourVisto', 'true');
});
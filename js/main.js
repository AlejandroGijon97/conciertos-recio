document.addEventListener('DOMContentLoaded', function () {

    /*VALIDACIÓN DEL FORMULARIO*/
    const form = document.getElementById('registrarUsuario');
    const successMsg = document.getElementById('successMsg');

    if (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();

            // Recogemos los valores de los campos
            const nombre = document.getElementById('nombre').value.trim();
            const correo = document.getElementById('correo').value.trim();
            const contrasena = document.getElementById('contrasena').value;

            let valido = true;

            //NOMBRE >4 carácteres
            const inputNombre = document.getElementById('nombre');
            if (nombre.length < 4) {
                inputNombre.classList.add('is-invalid');
                inputNombre.nextElementSibling.textContent = 'El nombre debe tener al menos 4 caracteres.';
                valido = false;
            } else {
                inputNombre.classList.remove('is-invalid');
            }

            //EMAIL: terminación en @educastur.es o google.com
            const inputCorreo = document.getElementById('correo');
            const emailValido = correo.endsWith('@educastur.es') || correo.endsWith('@gmail.com');
            if (!emailValido) {
                inputCorreo.classList.add('is-invalid');
                inputCorreo.nextElementSibling.textContent = 'El email debe terminar en @educastur.es o @gmail.com.';
                valido = false;
            } else {
                inputCorreo.classList.remove('is-invalid');
            }

            //CIMTRASEÑA
            const inputPass = document.getElementById('contrasena');
            if (contrasena.length < 8) {
                inputPass.parentElement.nextElementSibling.textContent = 'La contraseña debe tener al menos 8 caracteres.';
                inputPass.classList.add('is-invalid');
                valido = false;
            } else {
                inputPass.classList.remove('is-invalid');
            }

            // ── Si todo es válido, mostrar mensaje de éxito ──
            if (valido) {
                form.style.display = 'none';
                successMsg.style.display = 'block';
            }
        });
    }

    /* ── TOGGLE OJO: mostrar / ocultar contraseña ── */
    const toggleBtn = document.getElementById('togglePassword');
    const passInput = document.getElementById('contrasena');
    const eyeIcon = document.getElementById('eyeIcon');

    if (toggleBtn && passInput) {
        toggleBtn.addEventListener('click', function () {
            const visible = passInput.type === 'text';
            passInput.type = visible ? 'password' : 'text';
            eyeIcon.className = visible ? 'bi bi-eye' : 'bi bi-eye-slash';
        });
    }

    /* ── SCROLL SUAVE A SECCIONES ── */
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    /* ── NAVBAR: resalta el enlace activo al hacer scroll ── */
    const sections = document.querySelectorAll('section[id], div[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', function () {
        let current = '';
        sections.forEach(function (section) {
            if (window.scrollY >= section.offsetTop - 80) {
                current = section.getAttribute('id');
            }
        });
        navLinks.forEach(function (link) {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });

    /*CALCULADORA DE ENTRADAS*/
    const artistaSelect = document.getElementById('artistaSelect');
    const tipoSelect = document.getElementById('tipoSelect');
    const cantidadInput = document.getElementById('cantidadInput');
    const totalDisplay = document.getElementById('totalDisplay');
    const btnComprar = document.getElementById('btnComprar');
    const ticketSuccess = document.getElementById('ticketSuccess');

    function calcularTotal() {
        const precioArtista = parseFloat(artistaSelect.value) || 0;
        const multiplicador = parseFloat(tipoSelect.value) || 0;
        const cantidad = parseInt(cantidadInput.value) || 0;

        if (precioArtista && multiplicador && cantidad > 0) {
            const total = precioArtista * multiplicador * cantidad;
            totalDisplay.textContent = total.toFixed(2) + ' €';
        } else {
            totalDisplay.textContent = '— €';
        }
    }

    // Recalcula en tiempo real al cambiar cualquier campo
    artistaSelect.addEventListener('change', calcularTotal);
    tipoSelect.addEventListener('change', calcularTotal);
    cantidadInput.addEventListener('input', calcularTotal);

    // Botón confirmar compra
    btnComprar.addEventListener('click', function () {
        const precioArtista = parseFloat(artistaSelect.value) || 0;
        const multiplicador = parseFloat(tipoSelect.value) || 0;
        const cantidad = parseInt(cantidadInput.value) || 0;

        if (!precioArtista || !multiplicador || cantidad < 1) {
            alert('Por favor, completa todos los campos antes de confirmar.');
            return;
        }

        ticketSuccess.style.display = 'block';
        btnComprar.disabled = true;
    });

});

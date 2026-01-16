const nombre = document.getElementById("nombre");
const correo = document.getElementById("correo");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const edad = document.getElementById("edad");
const btnEnviar = document.getElementById("btnEnviar");
const formulario = document.getElementById("formulario");

// Expresión regular correo
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Contraseña: mínimo 8 caracteres, un número y un caracter especial
const passwordRegex = /^(?=.*[0-9])(?=.*[!@#$%^&*]).{8,}$/;

function validarNombre() {
    if (nombre.value.length < 3) {
        errorNombre.textContent = "Mínimo 3 caracteres";
        nombre.classList.add("invalido");
        nombre.classList.remove("valido");
        return false;
    }
    errorNombre.textContent = "";
    nombre.classList.add("valido");
    nombre.classList.remove("invalido");
    return true;
}

function validarCorreo() {
    if (!emailRegex.test(correo.value)) {
        errorCorreo.textContent = "Correo no válido";
        correo.classList.add("invalido");
        correo.classList.remove("valido");
        return false;
    }
    errorCorreo.textContent = "";
    correo.classList.add("valido");
    correo.classList.remove("invalido");
    return true;
}

function validarPassword() {
    if (!passwordRegex.test(password.value)) {
        errorPassword.textContent = "Mínimo 8 caracteres, un número y un símbolo";
        password.classList.add("invalido");
        password.classList.remove("valido");
        return false;
    }
    errorPassword.textContent = "";
    password.classList.add("valido");
    password.classList.remove("invalido");
    return true;
}

function validarConfirmPassword() {
    if (confirmPassword.value !== password.value || confirmPassword.value === "") {
        errorConfirmPassword.textContent = "Las contraseñas no coinciden";
        confirmPassword.classList.add("invalido");
        confirmPassword.classList.remove("valido");
        return false;
    }
    errorConfirmPassword.textContent = "";
    confirmPassword.classList.add("valido");
    confirmPassword.classList.remove("invalido");
    return true;
}

function validarEdad() {
    if (edad.value < 18) {
        errorEdad.textContent = "Debes ser mayor de 18 años";
        edad.classList.add("invalido");
        edad.classList.remove("valido");
        return false;
    }
    errorEdad.textContent = "";
    edad.classList.add("valido");
    edad.classList.remove("invalido");
    return true;
}

function validarFormulario() {
    if (
        validarNombre() &&
        validarCorreo() &&
        validarPassword() &&
        validarConfirmPassword() &&
        validarEdad()
    ) {
        btnEnviar.disabled = false;
    } else {
        btnEnviar.disabled = true;
    }
}

// Eventos en tiempo real
nombre.addEventListener("input", validarFormulario);
correo.addEventListener("input", validarFormulario);
password.addEventListener("input", validarFormulario);
confirmPassword.addEventListener("input", validarFormulario);
edad.addEventListener("input", validarFormulario);

// Envío
formulario.addEventListener("submit", function(e) {
    e.preventDefault();
    alert("✅ Formulario enviado correctamente");
    formulario.reset();
    btnEnviar.disabled = true;
});

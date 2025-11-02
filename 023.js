
function esDispositivoMovil() {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}


function mostrarAccesoDenegado() {
    
    const mensajeDiv = document.createElement('div');
    mensajeDiv.textContent = 'ACCESS DENIED MOBILE DEVICE ONLY';
    mensajeDiv.style.cssText = `
        all: initial;
        position: fixed;
        top: 0;
        left: 0;
        margin: 0;
        padding: 0;
        font: initial;
        color: initial;
        background: initial;
    `;
    
   
    document.body.innerHTML = '';
    document.body.style.cssText = 'all: initial; margin: 0; padding: 0;';
    document.body.appendChild(mensajeDiv);
}


document.addEventListener('DOMContentLoaded', function() {
    if (!esDispositivoMovil()) {
        mostrarAccesoDenegado();
    }
});


window.addEventListener('load', function() {
    if (!esDispositivoMovil()) {
        mostrarAccesoDenegado();
    }
});
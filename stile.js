document.getElementById('formulario-inicio').addEventListener('submit', function(e) {
    e.preventDefault();

    const nombre = document.getElementById('nombre-novia').value;
    
   
    localStorage.setItem('nombreNovia', nombre);

    
    window.location.href = 'segunda.html';
});
// Variable global para almacenar la operación actual
let operacionActual = '';
let operadorAnterior = '';
let resetearPantalla = false;

// Función para agregar números y operadores
function agregar(valor) {
    const pantalla = document.getElementById('resultado');
    
    if (resetearPantalla) {
        pantalla.value = '';
        resetearPantalla = false;
    }
    
    // Si es un operador y ya hay uno, calcular primero
    if (['+', '-', '*', '/'].includes(valor)) {
        if (operacionActual !== '' && pantalla.value !== '') {
            calcular();
        }
        operadorAnterior = valor;
        operacionActual = pantalla.value;
        resetearPantalla = true;
    } else {
        // Es un número o punto decimal
        if (valor === '.' && pantalla.value.includes('.')) {
            return; // No permitir múltiples puntos
        }
        pantalla.value += valor;
    }
}

// Función para calcular el resultado
function calcular() {
    const pantalla = document.getElementById('resultado');
    
    if (operacionActual === '' || operadorAnterior === '') {
        return;
    }
    
    try {
        const numero1 = parseFloat(operacionActual);
        const numero2 = parseFloat(pantalla.value);
        let resultado;
        
        switch (operadorAnterior) {
            case '+':
                resultado = numero1 + numero2;
                break;
            case '-':
                resultado = numero1 - numero2;
                break;
            case '*':
                resultado = numero1 * numero2;
                break;
            case '/':
                if (numero2 === 0) {
                    alert('Error: División por cero');
                    return;
                }
                resultado = numero1 / numero2;
                break;
            default:
                return;
        }
        
        // Mostrar resultado con máximo 8 decimales
        pantalla.value = parseFloat(resultado.toFixed(8));
        
        // Limpiar variables
        operacionActual = '';
        operadorAnterior = '';
        resetearPantalla = true;
        
    } catch (error) {
        pantalla.value = 'Error';
        operacionActual = '';
        operadorAnterior = '';
    }
}

// Función para limpiar todo
function limpiar() {
    document.getElementById('resultado').value = '';
    operacionActual = '';
    operadorAnterior = '';
    resetearPantalla = false;
}

// Función para borrar el último carácter
function borrar() {
    const pantalla = document.getElementById('resultado');
    pantalla.value = pantalla.value.slice(0, -1);
}

// Agregar soporte para teclado
document.addEventListener('keydown', function(event) {
    const tecla = event.key;
    
    // Números y operadores
    if ('0123456789+-*/.'.includes(tecla)) {
        agregar(tecla);
    }
    
    // Enter o = para calcular
    if (tecla === 'Enter' || tecla === '=') {
        event.preventDefault();
        calcular();
    }
    
    // Escape para limpiar
    if (tecla === 'Escape') {
        limpiar();
    }
    
    // Backspace para borrar
    if (tecla === 'Backspace') {
        event.preventDefault();
        borrar();
    }
});

// mensaje de bienvenida cuando carga la página
document.addEventListener('DOMContentLoaded', function() {
    console.log('Calculadora cargada correctamente');
    document.getElementById('resultado').placeholder = '0';
});
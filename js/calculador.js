class CalculadoraIMC {
    // para calcular el imc
    calcular(peso, altura) {
        return (peso / (altura * altura)).toFixed(2);
    }

    // obtener categoría y la imagen
    obtenerCategoria(imc) {
        if (imc <= 18.5) {
            return {
                categoria: "Bajo peso",
                imagen: "imagenes/pesoInsuficiente.png",
                mensaje: " El bajo peso puede indicar desnutrición o problemas médicos relacionados."
            };
        } else if (imc >= 18.5 && imc < 24.9 ) {
            return {
                categoria: "Peso normal",
                imagen: "imagenes/pesoNormal.png",
                mensaje: "Es el rango ideal asociado a un menor riesgo de enfermedades relacionadas con el peso."
            };
        } else if (imc >= 25 && imc < 29.9) {
            return {
                categoria: "Sobrepeso",
                imagen: "imagenes/sobrepeso.png",
                mensaje: "El sobrepeso puede indicar mayor riesgo de problemas cardiovasculares y metabólicos."
            };
        } else if( imc >= 30 && imc < 34.9) {
            return {
                categoria: "Obesidad",
                imagen: "imagenes/obesidad.png",
                mensaje: "La obesidad grado I (leve), aumenta el riesgo de enfermedades cardiovasculares, diabetes tipo 2 y otras complicaciones."
            };
        }
        else {
            return{
                categoria: "Obesidad Mórbida",
                imagen: "imagenes/obesidadMorbida.png",
                mensaje: "La obesidad mórbida supone un riesgo muy alto de complicaciones graves para la salud, necesitando habitualmente intervención médica especializada."
            }
        }
    }
}

// instanciar
const calculator = new CalculadoraIMC();

// escuchar el btl
document.getElementById('btnCalcularIMC').addEventListener('click', function() {
    // sacar los valores 
    const peso = parseFloat(document.getElementById('peso').value);
    const altura = parseFloat(document.getElementById('altura').value);
    
    // validar q pong abn los datos
    if (isNaN(peso) || isNaN(altura) || peso <= 0 || altura <= 0) {
        alert('Ingrese valores válidos');
        return;
    }
    
    // calcular el imc
    const imc = calculator.calcular(peso, altura);
    
    // obtener la categoría
    const info = calculator.obtenerCategoria(imc);
    
    // mostrar resultado
    mostrarResultado(imc, info);
});


function mostrarResultado(imc, info) {
    // mostrar el imc
    document.getElementById('resultadoIMC').innerHTML = `
        <strong>${imc}</strong>
        <br>
        <span>${info.categoria}</span>
        <br>
        <img src="${info.imagen}" alt="${info.categoria}" style="width: 100px; margin-top: 10px;">
        <br>
        <small style="color: #666; display: block; margin: 10px 0;">${info.mensaje}</small>
    `;
}
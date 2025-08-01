let numSecreto = 0;
let intentos = 0;
let listaNumerosSorteados=[];
function asignarTextElemento(elemento, texto){
    let elementoHTML =document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

function verificarIntento(){
    let numeroDeUsuario =parseInt(document.getElementById('valorUsuario').value);
    /*console.log(typeof(numeroDeUsuario));
    console.log(numSecreto)
    console.log(typeof(numSecreto))
    console.log(numeroDeUsuario)
    */
   console.log(intentos);
    if(numSecreto===numeroDeUsuario){// === igual en valor y tipo de dato
        asignarTextElemento('p',`Acertaste el número! en ${intentos} ${intentos ===1?' vez':' veces'} `)
        document.getElementById('reiniciar').removeAttribute('disabled')
    }else{
        //El usuario no acertó
        if (numeroDeUsuario> numSecreto) {
            asignarTextElemento('p', 'El número secreto es menor')
            intentos++;
        }else{
            asignarTextElemento('p', 'El número secreto es mayor')
            intentos++;
        }
        limpiarCaja()
    }

    return;
}

function generarNumSecreto() {
    let numeroGenerado = Math.floor((Math.random()*10)+1);
    console.log("Número generado: "+numeroGenerado)
    console.log("Lista: "+listaNumerosSorteados)

    //Si el número generado está incluido en la lista
    if (listaNumerosSorteados.includes(numeroGenerado)) {//recorrer el arreglo y ver si existe el valor dentro del arreglo
        return generarNumSecreto();//recursividad 
    }else{
        //guardar el numero generado en la lista
        listaNumerosSorteados.push(numeroGenerado);
        return numeroGenerado;
        
    }
}

function limpiarCaja(){
    let valorCaja = document.querySelector('#valorUsuario').value='';
   // document.getElementById('valorUsuario').value;
   //let valorCaja = document.querySelector('#valorUsuario')
   //valorCaja.value='';
}

function reiniciarJuego(){
    //Limpiar la caja
    limpiarCaja();
    //Indicar mensaje de inicio de intervalos
    //Generar el número aleatorio    
    //Inicializar el número de intentos
    condicionesIniciales()
    //deshabilitar el botón de nuevo juego

    
}

function condicionesIniciales() {
    asignarTextElemento('h1','Juego del número secreto!');
    asignarTextElemento('p','Indica un número del 1 al 100')
    numSecreto = generarNumSecreto();
    intentos = 1;
    console.log(numSecreto)
    document.querySelector('#reiniciar').setAttribute('disabled','true');
}

condicionesIniciales();
console.log(numSecreto)
//test


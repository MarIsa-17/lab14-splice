
const form = document.getElementById('recepcionDatos')
const indice = document.getElementById('indice')
const contador = document.querySelector('#indice span')
const nombreFruta = document.getElementById('nombreFruta')
const btnAgregar = document.getElementById('btnAgregar')
const muestraDatos = document.getElementById('muestraDatos')
const btnLimpiar = document.getElementById('btnLimpiar')

const listaFrutas = []
let modoEdicion = false
let indiceEditando = null

const guardarLocalStorage = () =>{
    localStorage.setItem('frutas', JSON.stringify(listaFrutas))
}

const cargarDesdeLocalStorage = () =>{
    const data = localStorage.getItem('frutas')
    if(data){
        listaFrutas.push(...JSON.parse(data))
        contador.textContent = listaFrutas.length
        actualizarRegistro()
    }
}

const actualizarRegistro = ()=>{
    muestraDatos.innerHTML = ''
    

    listaFrutas.forEach((nombre,i) => {

        const elementoNuevo = document.createElement('div')
        elementoNuevo.classList.add('registro-grid')
           
            const indiceElemento = document.createElement('p')
            indiceElemento.textContent = i +1
            
            const nombreElemento = document.createElement('h3')
            nombreElemento.textContent = nombre

            const btnEliminar = document.createElement('button')
            btnEliminar.textContent = 'Eliminar'
            btnEliminar.className = 'eliminar'

                btnEliminar.addEventListener('click',()=>{
                    listaFrutas.splice(i, 1)
                    contador.textContent = listaFrutas.length
                    guardarLocalStorage()
                    actualizarRegistro()
                } )

            const btnEditar = document.createElement('button')
            btnEditar.textContent = 'Editar'
            btnEditar.className = 'editar'

                btnEditar.addEventListener('click',()=>{
                    modoEdicion = true 
                    indiceEditando = i

                    nombreFruta.value=listaFrutas[i]
                    btnAgregar.textContent = 'Guardar'
                })

        elementoNuevo.appendChild(indiceElemento)
        elementoNuevo.appendChild(nombreElemento)
        elementoNuevo.appendChild(btnEliminar)
        elementoNuevo.appendChild(btnEditar)

    muestraDatos.appendChild(elementoNuevo) 
    })
    
}

const nuevoRegistro = (nombre) =>{
    if(modoEdicion){
        listaFrutas[indiceEditando] = nombre
        modoEdicion = false
        indiceEditando = null
        btnAgregar.textContent = 'Agregar'
    } else{
        listaFrutas.push(nombre)
        contador.textContent = listaFrutas.length
    }
    guardarLocalStorage()
    actualizarRegistro()
}


btnAgregar.addEventListener('click', ()=>{
    const fruta = nombreFruta.value.trim()
    if(fruta !== ''){
        nuevoRegistro(fruta)
        nombreFruta.value=''
    } else {
        alert('Debe ingresar fruta, para realizar el registro')
    }    
})

btnLimpiar.addEventListener('click', ()=>{
    if(confirm('¿Seguro que quiere eliminar todos los registros?')){
        listaFrutas.length = 0
        localStorage.removeItem('frutas') 
        muestraDatos.innerHTML = ''
        contador.textContent = 0
        actualizarRegistro()
    }
})

document.addEventListener('DOMContentLoaded', cargarDesdeLocalStorage)
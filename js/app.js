const cards = document.getElementById('card-dinamica')
const templateCard = document.getElementById('template-card').content
const btnNext = document.getElementById('btnNext')
const btnPrev = document.getElementById('btnPrev')
let nextUrl = 'https://rickandmortyapi.com/api/character'
let prevUrl = ''

document.addEventListener('DOMContentLoaded', () => {
     cargarDatos(nextUrl)
})

const cargarDatos = async (url) => {
    try {
        loadingData(true)
        const response = await fetch(url)
        const datos = await response.json()
        console.log ('@@@ datos =>', datos)
        nextUrl = datos.info.next
        prevUrl = datos.info.prev
        console.log('@@@ datos =>', datos, nextUrl, prevUrl)
        dibujaPersonajes(datos.results)
    } catch (error) {
        console.log('@@@ error =>', error)
    } finally {
        loadingData(false)
    }  
}

const loadingData = (estado) => {
    const loading = document.getElementById('loading')
    if (estado) {
        loading.classList.remove('d-none')
    } else {
        loading.classList.add('d-none')
    }
}

const dibujaPersonajes = (datos) => {
    const fragment = document.createDocumentFragment()
    cards.textContent = ''
    datos.forEach((personaje) => {
        const clone = templateCard.cloneNode(true)
        clone.querySelector('img').setAttribute('src', personaje.image)
        clone.querySelector('h5').textContent = personaje.name
        clone.querySelector('p').textContent = personaje.species
        fragment.appendChild(clone)
    })
    cards.appendChild(fragment)
} 

btnNext.addEventListener('click', () => {
    if (nextUrl && nextUrl !== '') {
        cargarDatos(nextUrl)
    }
})

btnPrev.addEventListener('click', () => {
    console.log('@@@ prevUrl =>', prevUrl)
    if (prevUrl && prevUrl !== '') {
        cargarDatos(prevUrl)
    } else {
        alert('No hay antes')
    }
})
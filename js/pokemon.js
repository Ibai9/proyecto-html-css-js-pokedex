async function cargarPokemonDetails() {
  const respuesta = await fetch("./js/pokemonDetails.json") // Hace la peticion con await este le responde una promesa, una vez ya cargue la promesa le pasara los datos

  if (!respuesta.ok) {// si falla esa promesa
    throw new Error(`No se pudo cargar el JSON (${respuesta.status})`)
  }

  return respuesta.json() // pasas la promesa json
}

let pokemonDetails = []

try {
  pokemonDetails = await cargarPokemonDetails()
} catch (error) {
  console.error("Error al cargar los Pokémon:", error)
}

document.getElementById("buscador_pokemon").addEventListener("input", buscadorPokemon) // Esta linkau con el form y cada vez que le des  enviar el cuestionario te manda  la funcion buscar pokemon

function buscadorPokemon(event){
  const valorIntroducido = event.currentTarget.elements.namedItem("pokemon").value // El valor que has metido en el buscador como input el name item "pokemon" es el nombre que se encuentra en el input del html (dentro del form) como name="pokemon"
  console.log(event)
  
  // Aqui en lo de abajo se crea una nueva lista con el filter solo con los nombres que coinciden con el que acabas de buscar
  const pokemonListNueva = pokemonDetails.filter(pokemon =>
    valorIntroducido.toLowerCase() === "" || pokemon.name === valorIntroducido.toLowerCase()
  )
    
  obtenerPokemon(pokemonListNueva) // Aqui dibujas la lista nueva
  
  // Para que cuando se recargue la pagina no se borre
  event.preventDefault() 

}

// Esta funcion es para mapear los tipos de pokemons ya que hay casos que hay dos o mas y para ello y va returneando el codigo asi
// Se puede meter en el codigo sin hacer una funcion tambien haciendo lo siguente
// `+
//   pokemon.types.map(tipo => `
//     <div class="caja_de_${tipo}" style="background-color: var(--color-${tipo});">
//       <img src="img/tipos/${tipo}.svg" alt="${tipo} + logo" />
//       <p>${tipo}</p>
//     </div>
// +`

function funcionDeTipos(pokemon){  
  return pokemon.types.map(tipo => `
    <div class="caja_de_${tipo}" style="background-color: var(--color-${tipo});">
      <img src="img/tipos/${tipo}.svg" alt="${tipo} + logo" />
      <p>${tipo}</p>
    </div>
  `).join("") // El join hace que se quite el "," y que hay separacion entre los distintos tipos sin el join("") se quedaria asi "<div>grass</div>", "<div>poison</div>" esto une los dos trozos
}

// Esto es para mapear solo el tipo mapea los tipos de los pokemons y solo devuelve el tipo. Lo usamos para meterlo dentro de las class y asi para css
function funcionDeTipos2(pokemon){  
  return pokemon.types.map(tipo => tipo)
}




function funcionPuntuacion(pokemon){
  
  // El Objecto.entries lo que hace es que en puntuacion si le llega {HP: 65, ATK: 72} que este lo separe por objetos como entra por: [["HP", 65], ["ATK", 72]]
  // Y luego mapea estos objetos itera uno por uno los objetos y para facilitarlo se divide por [etiqueta, valor] se le da al primer objeto el valor de etiqueta
  // y al segundo el valor de la puntuacion. Se podria hacer tambien ((puntuacion) => const etiqueta=puntuacion[0] const valor=puntuacion[1]) es lo mismo. Mas facil
  // y limpio la primera opcion la que esta yo creo.

  console.log(Object.entries(pokemon.puntuacion))
  return Object.entries(pokemon.puntuacion).map(([etiqueta, valor]) => `
    <div>
      <p>${etiqueta}</p>
      <strong>${String(valor)}</strong>
      <progress
        class="progreso"
        value="${valor}"
        max="999"
        aria-label="${etiqueta} de ${pokemon.name}"
      >${valor} de 999</progress>
    </div>
  `).join("")
}

const contenedor_lista_pokemon = document.getElementById("pokedex_list") // Esto es para identificar la seccion del html donde queremos meter la seccion

// Esta es la funcion principal del codigo, aqui ponemos definimos todo el html y metemos los valores dentro 
function obtenerPokemon (pokemonDetails){

    // aqui mapeas todos la lista de pokemons que te han pasau 
    const pokemon_list = pokemonDetails.map(pokemon => {
      // Aqui definimos mas facil cada valor y si necesita alguna cosa especial lo hacemos aqui
      const name = pokemon.name.toUpperCase()
      const numero  =  (pokemon.id / 100)>=1 ? "#" + pokemon.id : (pokemon.id / 10)>=1 ? "#0" + pokemon.id : "#00" + pokemon.id
      const altura = (pokemon.height/10) + " m"
      const peso = (pokemon.weight/10) + " kg"
      // aqui le llamamos a las dos funciones para los tipos de lo los pokemos una para que printe y la otra que la usamos para css y asi
      const tiposFuncion = funcionDeTipos(pokemon)
      const tiposFuncion2 = funcionDeTipos2(pokemon)
      

      // TODO ESTO ES PARA METER A LA LISTA GENERAL DE POKEMONDETAILS UN OBJETO NUEVO "PUNTUACION"

      // con esto creo puntuacion un objeto vacio nuevo igual que puede tener dentro del objeto pokemon otros como name, id, height...
      pokemon.puntuacion = {}

      // En esta etiqueta defines todas laa etiquetas 
      const etiquetas = ["HP", "ATK", "DEF", "SAT", "SDF", "SDP"]

      // Aqui se hace por cada etiqueta distinta es decir HP, ATK, DEF... se le asigna un valor random
      etiquetas.forEach(etiqueta => {
        const variacion = Math.floor(Math.random() * 25) - 10
        const puntuacion = pokemon.base_experience + variacion
        pokemon.puntuacion[etiqueta] = Math.min(puntuacion, 999)
      })

      // Le llamas a la funcion con la lista para que puedas meter luego la parte del html mas facil 
      const puntuacionFuncion = funcionPuntuacion(pokemon)

      const foto = pokemon.sprites.front_default

      // AQUI RETURNEAS TODO EL HTML PARA METER CADA CARD DE POKEMON

      return `      <div class="col-12 col-md-6 col-lg-4">
                        <article id="bulbasaur" class="tipo_${tiposFuncion2}" style="background-color: var(--color-${tiposFuncion2});">
                            <div class="info_general">
                                <h2>${name}</h2>
                                <p>${numero}</p>
                            </div>

                            <img src="${foto}" class="imagen_pokemon" alt="imagen_${name}"/>
                            
                            <section class="informacion">
                                <!--  -->
                                <div class="tipo"> 
                                    
                                  ${tiposFuncion}      
                                </div>
                                <div class="peso_altura">
                                    <img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgMjQgMjQiPgoJPHBhdGggZD0iTTAgMGgyNHYyNEgweiIgZmlsbD0ibm9uZSIgLz4KCTxnIGZpbGw9Im5vbmUiPgoJCTxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZmlsbC1ydWxlPSJldmVub2RkIiBkPSJNMTUuNTggMi40MmMyLjgzIDAgNC4yNSAwIDUuMTIuODhjLjg4Ljg3Ljg4IDIuMjkuODggNS4xMnY3LjE2YzAgMi44MyAwIDQuMjUtLjg4IDUuMTJjLS44Ny44OC0yLjI5Ljg4LTUuMTIuODhIOC40MmMtMi44MyAwLTQuMjUgMC01LjEyLS44OGMtLjg4LS44Ny0uODgtMi4yOS0uODgtNS4xMlY4LjQyYzAtMi44MyAwLTQuMjUuODgtNS4xMmMuODctLjg4IDIuMjktLjg4IDUuMTItLjg4em0yLjU4IDQuM0wxNiAxMi4yNWwtMy45Ni0uN2wtNC4wNC43bC0yLjI0LTUuNTNsNi4yOC0xLjI0eiIgY2xpcC1ydWxlPSJldmVub2RkIiBvcGFjaXR5PSIuMiIgLz4KCQk8cmVjdCB3aWR0aD0iMTkuMTciIGhlaWdodD0iMTkuMTciIHN0cm9rZT0iY3VycmVudENvbG9yIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIHN0cm9rZS13aWR0aD0iMS41IiByeD0iMyIgdHJhbnNmb3JtPSJyb3RhdGUoOTAgMCAyMS41OClzY2FsZSgtMSAxKSIgLz4KCQk8cGF0aCBzdHJva2U9ImN1cnJlbnRDb2xvciIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBzdHJva2Utd2lkdGg9IjEuNSIgZD0iTTE0LjUzIDExLjljLjYzLjE2Ljk1LjI1IDEuMS4xOGMuMTctLjA3LjMtLjMuNTUtLjc4bDEuNC0yLjU3Yy4zOC0uNzIuNTctMS4wNy40Mi0xLjVzLS40OC0uNTUtMS4xMy0uODFBMTMgMTMgMCAwIDAgMTIgNS41NGMtMi4xNSAwLTMuNzguNDUtNC44Ni44OGMtLjY2LjI2LS45OS40LTEuMTQuODFjLS4xNS40My4wNS43OC40NCAxLjVsMS40IDIuNTdjLjI1LjQ3LjM4LjcuNTQuNzhjLjE2LjA2LjQ4LS4wMiAxLjEyLS4yYTEwIDEwIDAgMCAxIDIuNS0uMjhjMS4xMyAwIDEuOTYuMTQgMi41My4zbS45MyA1Ljk0SDguNTRtMi44My02LjI1bC0uNDItMy4xIiAvPgoJPC9nPgo8L3N2Zz4K" alt="icono_weight"/>
                                    <p class="datos_peso_altura">${peso}</p>
                                    <hr class="barra_separacion_peso_altura" />
                                    <img src="https://static.thenounproject.com/png/142747-200.png" alt="icono_height"/>
                                    <p class="datos_peso_altura">${altura}</p>
                                </div>
                                <div class="estadisticas">
                                    ${puntuacionFuncion}                                                    
                                </div>
                            </section>
                        </article>
                    </div>
      `}).join("")

    
    // LA LISTA QUE ACABAS DE RETURNEAR AL COMPLETO LO PRINTEAS DENTRO DEL HTML
    contenedor_lista_pokemon.innerHTML = pokemon_list
}
// LAMAS A LA FUNCION PARA QUE SE INCIE POR PRIMERA VEZ TODOS LOS POKEMONS
obtenerPokemon(pokemonDetails)


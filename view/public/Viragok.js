import Virag from "./Virag.js"

export default class Viragok {
	#szuloElem
	#objLista

	constructor(objLista, szuloElem) {
		this.#objLista = objLista
		this.#szuloElem = szuloElem
		this.megjelenit()
	}
	
	megjelenit() {
		this.#objLista.forEach(obj => {
			new Virag(obj, this.#szuloElem)
		})
	}
} 
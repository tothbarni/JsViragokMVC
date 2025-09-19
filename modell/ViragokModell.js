import { viragLista as kezdoLista } from "../adat.js"

export default class ViragokModell {
	#viragLista = []

	constructor(){
		this.#viragLista = [...kezdoLista]
	}

	setKedvenc(id, ertek = true){
		const index = this.#viragLista.findIndex(virag => virag.id === id)
		if(index > -1){
			this.#viragLista[index].kedvenc = ertek
		}
	}

	toggleKedvenc(id){
		const index = this.#viragLista.findIndex(virag => virag.id === id)
		if(index > -1){
			const aktualis = !!this.#viragLista[index].kedvenc
			this.#viragLista[index].kedvenc = !aktualis
		}
	}

	getOsszesVirag(){
		return [...this.#viragLista]
	}

	torolViragot(id){
		const idx = this.#viragLista.findIndex(v=> v.id === id)
		if(idx > -1){
			this.#viragLista.splice(idx,1)
		}
	}

	hozzaadViragot({ nev, kep }){
		let ujId
		if(this.#viragLista.length === 0){
			ujId = 1
		} else {
			const utolso = this.#viragLista[this.#viragLista.length - 1]
			ujId = utolso.id + 1
		}
		this.#viragLista.push({ id: ujId, nev, kep, kedvenc: false })
	}
} 
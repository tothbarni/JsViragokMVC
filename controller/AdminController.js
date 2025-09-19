import { adminModell } from "../modell/AdminModell.js"
import AdminViragok from "../view/admin/AdminViragok.js"
import Urlap from "../view/admin/Urlap.js"

export default class AdminController {
	#szuloElem

	constructor(szuloElem){
		this.#szuloElem = szuloElem
	}

	megjelenitLista(){
		this.#szuloElem.innerHTML = ""
		new AdminViragok(adminModell.getOsszesVirag(), this.#szuloElem)
	}

	megjelenitUrlap(){
		this.#szuloElem.innerHTML = ""
		new Urlap(this.#szuloElem)
	}

	esemenykezelo(){
		window.addEventListener('torles', (e)=>{
			adminModell.torolViragot(e.detail)
			this.megjelenitLista()
		})
		window.addEventListener('ujVirag', (e)=>{
			adminModell.hozzaadViragot(e.detail)
			this.megjelenitLista()
		})
	}
} 
export default class Urlap {
	#szuloElem

	constructor(szuloElem){
		this.#szuloElem = szuloElem
		this.#render()
	}

	#render(){
		this.#szuloElem.innerHTML = `
			<div class="admin-wrap">
				<h2>Új virág felvétele</h2>
				<form id="uj-virag-form" class="form">
					<div class="form-row">
						<label for="nev">Név</label>
						<input type="text" id="nev" name="nev" required>
					</div>
					<div class="form-row">
						<label for="kep">Kép elérési út</label>
						<input type="text" id="kep" name="kep" placeholder="kepek/valami.jpg" required>
					</div>
					<div class="form-actions">
						<button class="btn primary" type="submit">Hozzáadás</button>
					</div>
				</form>
			</div>
		`
		const form = this.#szuloElem.querySelector('#uj-virag-form')
		form.addEventListener('submit', (e)=>{
			e.preventDefault()
			const nev = form.nev.value.trim()
			const kep = form.kep.value.trim()
			if(!nev || !kep) return
			const esemeny = new CustomEvent('ujVirag', { detail: { nev, kep } })
			window.dispatchEvent(esemeny)
			form.reset()
		})
	}
} 
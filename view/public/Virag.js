export default class Virag {
	#szuloElem
	#obj={}
	#gombElem
	#kedvencGomb

	constructor(obj, szuloElem) {
		this.#obj = obj
		this.#szuloElem = szuloElem
		this.megjelenit()
		this.#gombElem = document.getElementById(this.#obj.id)
		this.#kedvencGomb = document.getElementById(`fav-${this.#obj.id}`)
		this.esemenyTrigger()
	}

	megjelenit() {
		let txt=`
		<div class="card">
			<div class="card-media">
				<img src="${this.#obj.kep}" alt="${this.#obj.nev}">
			</div>
			<div class="card-content">
				<h3 class="card-title">${this.#obj.nev}</h3>
				<div class="card-actions">
					<button class="btn primary" id="${this.#obj.id}">Kiválasztás</button>
					<button class="heart-btn" id="fav-${this.#obj.id}" title="Kedvenc">
						<span class="heart-icon">🖤</span>
					</button>
				</div>
			</div>
		</div>
		`
		this.#szuloElem.insertAdjacentHTML("beforeend", txt)
	}

	esemenyTrigger() {
		this.#gombElem.addEventListener("click", () => {
			let esemeny = new CustomEvent("kivalasztas", {detail: this.#obj.id})
			window.dispatchEvent(esemeny)
		})
		this.#kedvencGomb.addEventListener("click", () => {
			let esemeny = new CustomEvent("kedvencToggle", { detail: this.#obj.id })
			window.dispatchEvent(esemeny)
		})
	}
} 
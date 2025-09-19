export default class AdminViragSor {
	#obj
	#tbody

	constructor(obj, tbody){
		this.#obj = obj
		this.#tbody = tbody
		this.#megjelenit()
	}

	#megjelenit(){
		const tr = document.createElement('tr')
		tr.innerHTML = `
			<td>${this.#obj.id}</td>
			<td>${this.#obj.nev}</td>
			<td><img src="${this.#obj.kep}" alt="${this.#obj.nev}" style="width:64px;height:48px;object-fit:cover;border-radius:6px;border:1px solid rgba(17,24,39,0.12)"></td>
			<td><button class="btn danger" data-id="${this.#obj.id}">Törlés</button></td>
		`
		const btn = tr.querySelector('button')
		btn.addEventListener('click', ()=>{
			const esemeny = new CustomEvent('torles', { detail: this.#obj.id })
			window.dispatchEvent(esemeny)
		})
		this.#tbody.appendChild(tr)
	}
} 
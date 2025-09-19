import AdminViragSor from "./AdminViragSor.js"

export default class AdminViragok {
	#szuloElem
	#lista

	constructor(lista, szuloElem){
		this.#lista = lista
		this.#szuloElem = szuloElem
		this.#megjelenit()
	}

	#megjelenit(){
		this.#szuloElem.innerHTML = `
			<div class="admin-wrap">
				<h2>Admin - Virágok</h2>
				<div class="table-scroll">
					<table class="table">
						<thead>
							<tr>
								<th>ID</th>
								<th>Név</th>
								<th>Kép</th>
								<th>Művelet</th>
							</tr>
						</thead>
						<tbody id="admin-tbody"></tbody>
					</table>
				</div>
			</div>
		`
		let tbody = this.#szuloElem.querySelector('#admin-tbody')
		this.#lista.forEach(obj => new AdminViragSor(obj, tbody))
	}
} 
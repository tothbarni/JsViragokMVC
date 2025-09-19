import { adminModell } from "../modell/AdminModell.js"
import Viragok from "../view/public/Viragok.js"
import AdminController from "./AdminController.js"

let szuloElem = document.querySelector("article")
const adminController = new AdminController(szuloElem)
adminController.esemenykezelo()

function viragokMegjelenit(){
	szuloElem.innerHTML = ""
	new Viragok(adminModell.getOsszesVirag(), szuloElem)
}

function adminMegjelenit(){
	adminController.megjelenitLista()
}

function urlapMegjelenit(){
	adminController.megjelenitUrlap()
}

viragokMegjelenit()

window.addEventListener("kivalasztas", (e) => {
	console.log(e.detail)
})

window.addEventListener("kedvencToggle", (e) => {
	adminModell.toggleKedvenc(e.detail)
	console.table(adminModell.getOsszesVirag())
})


document.getElementById('nav-home').addEventListener('click', (e)=>{
	viragokMegjelenit()
})

document.getElementById('nav-admin').addEventListener('click', (e)=>{
	adminMegjelenit()
})

document.getElementById('nav-urlap').addEventListener('click', (e)=>{
	urlapMegjelenit()
}) 
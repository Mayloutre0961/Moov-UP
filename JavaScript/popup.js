const popup = document.getElementById('inscription-popup')
const validation = document.getElementById('validation')
const formulaire = document.getElementById('formulaire-inscription')

formulaire.addEventListener("submit", (e) => e.preventDefault() )

function openPopup() {
    popup.showModal()
}

function closePopup() {
    popup.close()
}

/*
* gestion validation du formulaire
*/
function valider() {
    validation.style.display = 'block'
    setTimeout(closePopup,1500)
}

setTimeout(openPopup,3000)



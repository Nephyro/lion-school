'use strict'

import { criarHearder } from "./components/header.js"
import { criarFooter } from "./components/footer.js"
import { criarHome } from "./pages/home.js"

async function iniciar() {
    
    criarHearder()

    document.body.insertAdjacentHTML(
        "beforeend",
        await criarHome()
    )

    document.body.insertAdjacentHTML(
        "beforeend",
        criarFooter()
    )
}

iniciar()
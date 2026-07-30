'use strict'

import { criarHeader } from "./components/header.js"
import { criarFooter } from "./components/footer.js"
import { criarHome, ativarEventosHome } from "./pages/home.js"


async function iniciar() {

    criarHeader()

    document.body.insertAdjacentHTML(
        "beforeend",
        `
        <main id="app"></main>
        `
    )

    document.body.insertAdjacentHTML(
        "beforeend",
        criarFooter()
    )

    const app = document.querySelector("#app")

    app.insertAdjacentHTML(
        "beforeend",
        await criarHome()
    )

    ativarEventosHome()
}


iniciar()
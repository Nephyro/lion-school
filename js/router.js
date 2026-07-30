'use strict'

import { criarHome, ativarEventosHome } from "./pages/home.js"


export async function voltar(){

    const app = document.querySelector("#app")


    app.replaceChildren()


    app.insertAdjacentHTML(
        "beforeend",
        await criarHome()
    )


    ativarEventosHome()

}
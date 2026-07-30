'use strict'

import { voltar } from "../router.js";

export function criarHeader() {
    document.body.insertAdjacentHTML("afterbegin", `
    <header class="flex justify-between bg-[var(--primary)] text-white h-30 px-24">
        <div class="flex gap-6 items-center">
            <img src="./img/logo3.svg" alt="Logo" class="w-16">
            <p class="text-2xl font-medium leading-tight">
                Lion<br> 
                School</p>
        </div>
        <button id="btnVoltar" class="flex gap-3 items-center cursor-pointer">
            <img src="./img/voltar.svg" alt="voltar">
            <p class="text-4xl font-medium">Voltar</p>
        </button>
    </header>
    `);

    document.getElementById("btnVoltar").addEventListener("click", () => {
        voltar()
    });
}
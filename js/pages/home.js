'use strict'

import { getCursos } from '../services/api.js'


export async function criarHome() {

    const cursos = await getCursos()


    return `

        <main class="flex justify-center items-center flex-1 px-24 pt-30 pb-10">

            <section class="flex items-center justify-between w-full">


                <div class="flex flex-col gap-20">

                    <h1 class="flex flex-col text-6xl leading-tight font-light">
                        <span class="flex gap-3">
                            Escolha um
                            <span class="text-[var(--primary)] font-semibold">
                                curso
                            </span>
                        </span>
                        <span>
                            para gerenciar
                        </span>
                    </h1>

                    <img
                        src="../../img/devices.svg"
                        class="w-[480px]"
                    >
                </div>

                <img
                    src="../../img/studant.svg"
                    alt="Aluno"
                >

                <div class="flex flex-col gap-20">
                    ${cursos.map(criarBotaoCurso).join("")}
                </div>

            </section>
        </main>
    `
}


export function ativarEventosHome(){

    document.querySelectorAll(".curso")
    .forEach(botao => {


        botao.addEventListener("click", async ()=>{

            const id = botao.dataset.id

            console.log("Curso selecionado:", id)

            const app = document.querySelector("#app")

            const { criarCursos, ativarEventosCursos } = await import("./cursos.js")


            app.replaceChildren()


            app.insertAdjacentHTML(
                "beforeend",
                await criarCursos(id)
            )

            ativarEventosCursos()

        })


    })

}



function criarBotaoCurso(curso){

    return `
        <button
            class="curso flex items-center gap-6
            bg-[var(--primary)]
            text-white
            w-[340px]
            h-44
            px-10
            shadow-lg
            shadow-black/80
            hover:scale-105
            transition
            cursor-pointer
            justify-center"

            data-id="${curso.id}"
        >

            <img
                src="${curso.icon}"
                class="w-16 h-16 object-contain filter invert"
            >

            <span class="text-5xl font-medium">
                ${curso.sigla}
            </span>

        </button>
    `
}
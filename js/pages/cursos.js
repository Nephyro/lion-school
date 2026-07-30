'use strict'

import { getCurso } from "../services/api.js"


export async function criarCursos(id){

    const curso = await getCurso(id)

    return `

    <main class="flex justify-center">
        <section class="flex flex-col items-center justify-center w-full">

        <div class="flex bg-[#BCC2E5] py-10 px-24 mb-10 w-full justify-between">

            <div class="relative">
                <button id="btnStatus" class="text-[var(--primary)] font-semibold">Status</button>
                <div 
                        id="menuStatus"
                        class="
                        absolute
                        hidden
                        bg-[var(--primary)]
                        shadow-lg
                        rounded
                        p-3
                        mt-2
                        w-40
                        text-white
                        "
                    >

                    <button 
                            class="
                            status
                            flex
                            items-center
                            gap-2
                            w-full
                            hover:bg-gray-100
                            p-2
                            cursor-pointer
                            "
                        >
                            Status
                            <span>✓</span>
                        </button>

                        <button 
                            class="
                            status
                            flex
                            items-center
                            gap-2
                            w-full
                            hover:bg-gray-100
                            p-2
                            cursor-pointer
                            "
                            data-id="1"
                        >
                            Cursando
                            <span>✓</span>
                        </button>


                        <button 
                            class="
                            status
                            flex
                            items-center
                            gap-2
                            w-full
                            hover:bg-gray-100
                            p-2
                            cursor-pointer
                            "
                            data-id="2"
                        >
                            Finalizado
                            <span>✓</span>
                        </button>


                    </div>
            </div>

            <div class="flex flex-row gap-6 text-[var(--primary)]">
                <span class="flex font-semibold">LEGENDA</span>

                <div class="flex gap-2 items-center">
                    <div class="w-5 h-5 bg-[var(--primary)]"></div>
                    <span class="font-medium">Cursando</span>
                </div>

                <div class="flex gap-2 items-center">
                    <div class="w-5 h-5 bg-[var(--secondary)]"></div>
                    <span class="font-medium">Finalizado</span>
                </div>
            </div>
        </div>

            <div class="flex flex-col gap-10 items-center">
                <h1 class="text-6xl font-light">

                    <span class="text-[var(--primary)] font-semibold">

                        ${curso.nome}

                    </span>
                </h1>
            </div>

        </section>
    </main>
    `
}

export function ativarEventosCursos(){


    const btnStatus = document.querySelector("#btnStatus")

    const menuStatus = document.querySelector("#menuStatus")


    btnStatus.addEventListener("click", ()=>{

        menuStatus.classList.toggle("hidden")

    })


    document.querySelectorAll(".status")
    .forEach(status=>{


        status.addEventListener("click", ()=>{


            const idStatus = status.dataset.id


            console.log("Status escolhido:", idStatus)


            menuStatus.classList.add("hidden")


        })
    })
}
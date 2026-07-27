'use strict'

export function criarHome() {
    return `
        <main class="flex justify-center items-center flex-1 px-24 pt-30 pb-10">

            <section class="flex items-center justify-between w-full">
                <div class="flex flex-col gap-20">
                        <h1 class="flex flex-col text-6xl leading-tight font-light">
                        <span class="flex flex-row gap-3">
                            Escolha um <span class="text-[var(--primary)] font-semibold">curso</span>
                        </span> 
                            <span>para gerenciar</span>
                        </h1>

                    <img src="../../img/devices.svg" alt="Dispositivos" class="w-[480px]">
                </div>

                <img src="../../img/studant.svg" alt="Aluno"

                <div class="flex flex-col gap-6">
                        <button class="flex items-center gap-6 bg-[var(--primary)] text-white w-[340px] h-44 px-20 shadow-lg shadow-black/80 hover:scale-105 transition cursor-pointer">

                            <img src="../../img/ds.svg" class="w-18">

                            <span class="text-5xl font-medium">DS</span>
                        </button>


                        <button class="flex items-center gap-6 bg-[var(--primary)] text-white w-[340px] h-44 px-10 shadow-lg shadow-black/80 hover:scale-105 transition cursor-pointer">

                            <img src="../../img/redes.svg" class="w-18">

                            <span class="text-5xl font-medium">REDES</span>
                        </button>
                </div>
            </section>
        </main>
    `;
}
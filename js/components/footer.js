'use strict'

export function criarFooter() {
    return `
    <footer class="flex bg-[var(--primary)] text-white fixed bottom-0 w-full h-40 justify-between px-24 items-center">
    <div class="flex flex-col gap-2">
        <div class="flex items-center gap-3">
            <img src="./img/telefone.svg" alt="número">
            <p>(11) 4774-4700</p>
        </div>
        <div class="flex items-center gap-3">
            <img src="./img/icon-email.svg" alt="email">
            <p>lionschool@gmail.com</p>
        </div>
        <div class="flex items-center gap-3">
            <img src="./img/map.svg" alt="local">
            <p>Rua tcc, 211,  Centro, Jandira</p>
        </div>
    </div>
    <div class="flex items-center">
        <p>Copytight © 2026 | Anderson Ribeiro</p>
    </div>
    <div class="flex gap-6 h-15 items-center">
        <a href="https://www.youtube.com/watch?v=dQw4w9WgXcQ" target="_blank">
            <img src="./img/youtube.svg" alt="youtube">
        </a>
        <img src="./img/twitter.svg" alt="(x) antigo twitter">
        <img src="./img/instagram.svg" alt="instagram">
        <img src="./img/facebook.svg" alt="facebook">
    </div>
</footer>
    `;
}
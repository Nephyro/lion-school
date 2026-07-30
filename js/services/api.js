'use strict'

const URL = 'https://lion-school-phbo.onrender.com'

export async function getCursos() {
    const response = await fetch(`${URL}/cursos`)
    return await response.json()
}

export async function getAlunosCurso(idCurso) {
    const response = await fetch(`${URL}/alunos?curso_id=${idCurso}`)
    return await response.json()
}

export async function getAluno(id) {
    const response = await fetch(`${URL}/alunos/${id}`)
    return await response.json()
}

export async function getCurso(id) {
    const response = await fetch(`${URL}/cursos/${id}`)
    return await response.json()
}
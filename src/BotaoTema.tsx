import { useLayoutEffect, useState } from 'react'
import dia from './astro/dia.webp'
import noite from './astro/noite.webp'
import nuvens from './astro/nuvens.webp'
import sol from './astro/sol.webp'
import lua from './astro/lua.webp'
import './tema.css'

function temaInicial() {
  const atual = document.documentElement.dataset.tema
  if (atual === 'light' || atual === 'dark') return atual
  try {
    const salvo = localStorage.getItem('rian.tema')
    if (salvo === 'light' || salvo === 'dark') return salvo
  } catch { /* Sem armazenamento, vale o tema do sistema. */ }
  return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export function BotaoTema() {
  const raiz = document.documentElement
  const [escuro, definirEscuro] = useState(() => temaInicial() === 'dark')
  // A prévia pode pedir o deslize sem mudar a preferência de movimento do sistema.
  const deslizar = new URLSearchParams(location.search).get('animar') === '1'

  useLayoutEffect(() => {
    raiz.dataset.tema = raiz.style.colorScheme = escuro ? 'dark' : 'light'
    const barra = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')
    if (barra) barra.content = getComputedStyle(raiz).getPropertyValue('--tema-fundo').trim()
  }, [escuro, raiz])

  function alternar() {
    // Não animar a primeira pintura, inclusive ao restaurar o tema salvo.
    raiz.dataset.transicaoTema = ''
    definirEscuro(!escuro)
    try {
      localStorage.setItem('rian.tema', escuro ? 'light' : 'dark')
    } catch { /* A troca também funciona com o armazenamento bloqueado. */ }
  }

  return (
    <button type="button" className="botao-tema" aria-label="Tema escuro" aria-pressed={escuro}
      data-deslizar={deslizar || undefined} onClick={alternar}>
      <img className="noite" src={noite} alt="" />
      <img className="dia" src={dia} alt="" />
      <img className="nuvens" src={nuvens} alt="" />
      <span className="astro">
        <img className="sol" src={sol} alt="" />
        <img className="lua" src={lua} alt="" />
      </span>
    </button>
  )
}

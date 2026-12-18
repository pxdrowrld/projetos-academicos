import { useEffect, useState } from 'react'

const UM_SEGUNDO_MS = 1000

function formatarTempo(totalSegundos) {
  const minutos = String(Math.floor(totalSegundos / 60)).padStart(2, '0')
  const segundos = String(totalSegundos % 60).padStart(2, '0')
  return `${minutos}:${segundos}`
}

function Cronometro() {
  const [segundos, setSegundos] = useState(0)

  useEffect(() => {
    // Efeito colateral: um timer do navegador, fora do controle do React.
    const id = setInterval(() => {
      setSegundos((atual) => atual + 1)
    }, UM_SEGUNDO_MS)

    // Cleanup: roda quando o componente sai da tela. Sem ele o intervalo
    // continuaria rodando para sempre (vazamento de memória).
    return () => clearInterval(id)
  }, []) // [] = monta o timer uma única vez

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <p className="text-sm">Página aberta há</p>
      <p className="mt-1 font-mono text-3xl font-bold tabular-nums text-slate-900">
        {formatarTempo(segundos)}
      </p>
    </div>
  )
}

export default Cronometro

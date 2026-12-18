import clsx from 'clsx'

const variantes = {
  success: { caixa: 'bg-green-50 border-green-200 text-green-800', icone: '✓' },
  error: { caixa: 'bg-red-50 border-red-200 text-red-800', icone: '✕' },
  warning: { caixa: 'bg-amber-50 border-amber-200 text-amber-900', icone: '!' },
  info: { caixa: 'bg-sky-50 border-sky-200 text-sky-900', icone: 'i' },
}

function Alert({ variant = 'info', titulo, className, children }) {
  const estilo = variantes[variant]
  const papel = variant === 'error' || variant === 'warning' ? 'alert' : 'status'

  return (
    <div role={papel} className={clsx('flex gap-3 rounded-lg border p-4', estilo.caixa, className)}>
      <span
        aria-hidden="true"
        className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/70 text-sm font-bold"
      >
        {estilo.icone}
      </span>
      <div className="text-sm">
        {titulo && <p className="font-semibold">{titulo}</p>}
        {children && <div className={clsx(titulo && 'mt-0.5')}>{children}</div>}
      </div>
    </div>
  )
}

export default Alert

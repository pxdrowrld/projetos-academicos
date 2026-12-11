import clsx from 'clsx'

function Input({ id, label, error, hint, className, ...props }) {
  const idMensagem = `${id}-mensagem`
  const mensagem = error || hint

  return (
    <div className={clsx('flex flex-col gap-1.5', className)}>
      {label && (
        <label htmlFor={id} className="text-sm font-medium text-slate-800">
          {label}
        </label>
      )}
      <input
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={mensagem ? idMensagem : undefined}
        className={clsx(
          'h-10 rounded-lg border bg-white px-3 text-slate-900 placeholder:text-slate-500',
          'focus:outline-none focus:ring-2',
          error
            ? 'border-red-500 focus:ring-red-200'
            : 'border-slate-300 focus:border-indigo-500 focus:ring-indigo-200',
        )}
        {...props}
      />
      {mensagem && (
        <p id={idMensagem} className={clsx('text-sm', error ? 'text-red-600' : 'text-slate-500')}>
          {mensagem}
        </p>
      )}
    </div>
  )
}

export default Input

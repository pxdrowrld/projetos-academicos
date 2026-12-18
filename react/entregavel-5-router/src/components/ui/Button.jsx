import clsx from 'clsx'

const variantes = {
  primary: 'bg-indigo-600 text-white hover:bg-indigo-700 focus-visible:ring-indigo-500',
  secondary:
    'bg-white text-slate-700 ring-1 ring-inset ring-slate-300 hover:bg-slate-100 focus-visible:ring-indigo-500',
  danger: 'bg-red-600 text-white hover:bg-red-700 focus-visible:ring-red-500',
  ghost: 'text-slate-700 hover:bg-slate-100 focus-visible:ring-indigo-500',
}

const tamanhos = {
  sm: 'h-8 px-3 text-sm',
  md: 'h-10 px-4 text-sm',
  lg: 'h-12 px-6 text-base',
}

// Exportado para estilizar um <Link> com a mesma aparência de botão.
export function classesDoBotao({ variant = 'primary', size = 'md', className } = {}) {
  return clsx(
    'inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
    'disabled:cursor-not-allowed disabled:opacity-50',
    variantes[variant],
    tamanhos[size],
    className,
  )
}

function Button({ variant = 'primary', size = 'md', className, children, ...props }) {
  return (
    <button className={classesDoBotao({ variant, size, className })} {...props}>
      {children}
    </button>
  )
}

export default Button

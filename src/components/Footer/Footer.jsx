function Footer({ texto }) {
  return (
    <footer className="mt-16 border-t border-slate-200">
      <p className="mx-auto max-w-5xl px-6 py-6 text-sm text-slate-500">
        {texto} · {new Date().getFullYear()}
      </p>
    </footer>
  )
}

export default Footer

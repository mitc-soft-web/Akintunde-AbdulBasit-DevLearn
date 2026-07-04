import { createContext, useContext, useState, useCallback } from 'react'

const Ctx = createContext(null)

export function ToastProvider({ children }) {
  const [list, setList] = useState([])

  const toast = useCallback(({ title, description, variant }) => {
    const id = Date.now() + Math.random()
    setList(p => [...p, { id, title, description, variant }])
    setTimeout(() => setList(p => p.filter(t => t.id !== id)), 3800)
  }, [])

  return (
    <Ctx.Provider value={{ toast }}>
      {children}
      <div className="toast-portal">
        {list.map(t => (
          <div key={t.id} className={`toast ${t.variant === 'destructive' ? 'toast-err' : 'toast-ok'}`}>
            <div className="toast-title">{t.title}</div>
            {t.description && <div className="toast-desc">{t.description}</div>}
          </div>
        ))}
      </div>
    </Ctx.Provider>
  )
}

export function useToast() {
  return useContext(Ctx)
}

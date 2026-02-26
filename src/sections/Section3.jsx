import { useState } from 'react'

function Modal({ title, onClose, children }) {
  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <h3>{title}</h3>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        <div className="modal-body">
          {children}
        </div>
      </div>
    </div>
  )
}

const code = `function Modal({ title, onClose, children }) {
  return (
    <div className="modal-overlay">
      <div className="modal">
        <div className="modal-header">
          <h3>{title}</h3>
          <button onClick={onClose}>X</button>
        </div>
        <div className="modal-body">
          {children}
        </div>
      </div>
    </div>
  );
}

// Използване:
<Modal title="Потвърждение" onClose={() => setOpen(false)}>
  <p>Сигурни ли сте, че искате да предадете теста?</p>
  <div>
    <button onClick={() => setOpen(false)}>Отказ</button>
    <button onClick={handleSubmit}>Предай</button>
  </div>
</Modal>`

export default function Section3() {
  const [open, setOpen] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit() {
    setOpen(false)
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <section className="section">
      <div className="section-number">3</div>
      <h2>children + други props</h2>
      <p className="subtitle">
        Компонент може да приема <code>children</code> заедно с други props за максимална гъвкавост.
      </p>

      <pre className="code-block">{code}</pre>

      <div className="demo-label">Живо демо: Modal компонент</div>
      <div className="demo-box" style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <button className="modal-trigger-btn" onClick={() => setOpen(true)}>
          Отвори модал
        </button>
        {submitted && (
          <span style={{ color: '#00bc89', fontWeight: 600, fontSize: '.9rem' }}>
            ✓ Тестът е предаден успешно!
          </span>
        )}
      </div>

      {open && (
        <Modal title="Потвърждение" onClose={() => setOpen(false)}>
          <p>Сигурни ли сте, че искате да предадете теста?</p>
          <div className="modal-actions">
            <button className="btn-secondary" onClick={() => setOpen(false)}>Отказ</button>
            <button className="btn-primary" onClick={handleSubmit}>Предай</button>
          </div>
        </Modal>
      )}
    </section>
  )
}

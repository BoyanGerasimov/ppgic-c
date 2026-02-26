import { useState } from 'react'

function Button7({ children, color = '#017ae0', size = 'md', disabled = false, onClick }) {
  const sizeClass = `comp-btn size-${size}`
  const style = {
    background: disabled ? '#e9ecef' : color,
    color: disabled ? '#adb5bd' : '#fff',
  }
  return (
    <button className={sizeClass} style={style} disabled={disabled} onClick={onClick}>
      {children}
    </button>
  )
}

function PrimaryButton({ children, ...props }) {
  return <Button7 color="#017ae0" {...props}>{children}</Button7>
}
function SuccessButton({ children, ...props }) {
  return <Button7 color="#00bc89" {...props}>{children}</Button7>
}
function DangerButton({ children, ...props }) {
  return <Button7 color="#ff5241" {...props}>{children}</Button7>
}
function WarningButton({ children, ...props }) {
  return <Button7 color="#ffa807" {...props}>{children}</Button7>
}

function DeleteButton({ children, onConfirm, ...props }) {
  const [confirming, setConfirming] = useState(false)

  if (confirming) {
    return (
      <span style={{ display: 'inline-flex', gap: 6, alignItems: 'center' }}>
        <span style={{ fontSize: '.82rem', color: '#495057' }}>Сигурен ли си?</span>
        <DangerButton size="sm" onClick={() => { setConfirming(false); onConfirm?.() }} {...props}>
          Да
        </DangerButton>
        <Button7 size="sm" color="#adb5bd" onClick={() => setConfirming(false)}>
          Не
        </Button7>
      </span>
    )
  }

  return (
    <DangerButton onClick={() => setConfirming(true)} {...props}>
      {children}
    </DangerButton>
  )
}

const codeInheritance = `// Не работи в React!
class DangerButton extends Button {
  render() {
    return (
      <button style={{ color: "red" }}>
        {this.props.children}
      </button>
    );
  }
}`

const codeComposition = `// Специализация чрез композиция
function DangerButton({ children, ...props }) {
  return (
    <Button color="red" {...props}>
      {children}
    </Button>
  );
}`

const LOG_COLORS = {
  primary: '#017ae0',
  success: '#00bc89',
  danger:  '#ff5241',
  warning: '#ffa807',
  delete:  '#ff5241',
}

export default function Section7() {
  const [log, setLog] = useState(null)

  function press(label, type = 'primary') {
    setLog({ label, type })
    setTimeout(() => setLog(null), 2000)
  }

  return (
    <section className="section">
      <div className="section-number">7</div>
      <h2>Композиция vs Наследяване</h2>
      <p className="subtitle">
        React препоръчва композиция вместо наследяване за преизползване на логика между компоненти.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 20 }}>
        <div>
          <p style={{ fontWeight: 600, marginBottom: 8, color: '#ff5241', fontSize: '.88rem' }}>
            ✗ Наследяване (не се препоръчва)
          </p>
          <pre className="code-block" style={{ margin: 0 }}>{codeInheritance}</pre>
        </div>
        <div>
          <p style={{ fontWeight: 600, marginBottom: 8, color: '#00bc89', fontSize: '.88rem' }}>
            ✓ Композиция (препоръчано)
          </p>
          <pre className="code-block" style={{ margin: 0 }}>{codeComposition}</pre>
        </div>
      </div>

      <div className="demo-label">Живо демо: Бутони чрез композиция</div>
      <div className="demo-box">
        <div className="comp-section-label">Основни бутони (специализация на Button7):</div>
        <div className="btn-group">
          <PrimaryButton onClick={() => press('Основен', 'primary')}>Основен</PrimaryButton>
          <SuccessButton onClick={() => press('Успех', 'success')}>Успех</SuccessButton>
          <DangerButton  onClick={() => press('Опасност', 'danger')}>Опасност</DangerButton>
          <WarningButton onClick={() => press('Предупреждение', 'warning')}>Предупреждение</WarningButton>
        </div>

        <div className="comp-section-label">Размери (size prop):</div>
        <div className="btn-group" style={{ alignItems: 'center' }}>
          <PrimaryButton size="sm" onClick={() => press('Small', 'primary')}>Small</PrimaryButton>
          <PrimaryButton size="md" onClick={() => press('Medium', 'primary')}>Medium</PrimaryButton>
          <PrimaryButton size="lg" onClick={() => press('Large', 'primary')}>Large</PrimaryButton>
          <PrimaryButton disabled>Деактивиран</PrimaryButton>
        </div>

        <div className="comp-section-label">
          Композиция на композиция (DeleteButton = DangerButton + confirm):
        </div>
        <div className="btn-group" style={{ alignItems: 'center' }}>
          <DeleteButton onConfirm={() => press('Изтрито!', 'delete')}>
            Изтрий завинаги
          </DeleteButton>
        </div>

        <div className="action-log" style={{ marginTop: 16 }}>
          {log
            ? <><span style={{ color: LOG_COLORS[log.type], fontWeight: 700 }}>▶</span> Натиснат бутон: <strong style={{ color: LOG_COLORS[log.type] }}>{log.label}</strong></>
            : 'Натиснете някой бутон…'
          }
        </div>
      </div>
    </section>
  )
}

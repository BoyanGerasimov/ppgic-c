const CONFIG = {
  info:    { border: '#017ae0', bg: '#e8f4fd', icon: 'i',  label: 'Информация' },
  success: { border: '#00bc89', bg: '#e6f9f4', icon: '✓',  label: 'Успех!' },
  warning: { border: '#ffa807', bg: '#fff8e6', icon: '!',  label: 'Внимание!' },
  error:   { border: '#ff5241', bg: '#fef0ee', icon: '✗',  label: 'Грешка!' },
}

function InfoBox({ type, title, children }) {
  const c = CONFIG[type]
  return (
    <div className="info-box" style={{ borderColor: c.border, background: c.bg }}>
      <div className="info-box-icon" style={{ background: c.border }}>
        {c.icon}
      </div>
      <div className="info-box-content">
        <strong>{title}</strong>
        <div style={{ fontSize: '.85rem', color: '#495057', marginTop: 2 }}>{children}</div>
      </div>
    </div>
  )
}

const code = `function InfoBox({ type, title, children }) {
  const config = {
    info:    { border: "#017ae0", icon: "i" },
    success: { border: "#00bc89", icon: "✓" },
    warning: { border: "#ffa807", icon: "!" },
    error:   { border: "#ff5241", icon: "✗" },
  };

  const c = config[type];

  return (
    <div style={{ borderLeft: \`4px solid \${c.border}\`, padding: "16px" }}>
      <span>{c.icon}</span>
      <strong>{title}</strong>
      <div>{children}</div>
    </div>
  );
}`

export default function Section2() {
  return (
    <section className="section">
      <div className="section-number">2</div>
      <h2>Wrapper / Layout компоненти</h2>
      <p className="subtitle">
        <code>children</code> е изключително полезен за компоненти-обвивки (wrappers),
        които предоставят общо оформление.
      </p>

      <pre className="code-block">{code}</pre>

      <div className="demo-label">Живо демо: InfoBox wrapper с 4 типа</div>
      <div className="demo-box">
        <InfoBox type="info" title="Информация">
          Можете да променяте отговорите си преди да предадете теста.
        </InfoBox>
        <InfoBox type="success" title="Успех!">
          <div>Резултат: 87.5%</div>
          <div>Оценка: 5.50</div>
          <div>Правилни отговори: 7 / 8</div>
        </InfoBox>
        <InfoBox type="warning" title="Внимание!">
          Остават 2 минути до края на теста.
        </InfoBox>
        <InfoBox type="error" title="Грешка!">
          Не може да се запази прогресът. Моля, опитайте отново.
        </InfoBox>
      </div>
    </section>
  )
}

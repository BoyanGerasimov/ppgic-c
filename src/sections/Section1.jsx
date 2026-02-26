function Card({ children }) {
  return (
    <div className="card">
      {children}
    </div>
  )
}

const code = `function Card({ children }) {
  return (
    <div style={{
      border: "1px solid #d2d2d2",
      borderTop: "4px solid #017ae0",
      borderRadius: "8px",
      padding: "24px",
    }}>
      {children}
    </div>
  );
}

// Използване:
<Card>
  <h2>HTML тест</h2>
  <p>Основи на HTML езика</p>
</Card>`

function highlight(code) {
  return code
    .replace(/\b(function|return|const|let|var)\b/g, '<span class="kw">$1</span>')
    .replace(/("(?:[^"\\]|\\.)*")/g, '<span class="str">$1</span>')
    .replace(/\/\/.*/g, '<span class="cmt">$&</span>')
}

export default function Section1() {
  return (
    <section className="section">
      <div className="section-number">1</div>
      <h2>children prop – основи</h2>
      <p className="subtitle">
        <code>children</code> е специален prop, който съдържа всичко поставено между
        отварящия и затварящия таг на компонента.
      </p>

      <pre
        className="code-block"
        dangerouslySetInnerHTML={{ __html: highlight(code) }}
      />

      <div style={{ marginBottom: 20 }}>
        <p style={{ fontWeight: 600, marginBottom: 10 }}>Какво може да бъде <code>children</code>?</p>
        <ul style={{ paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 6, fontSize: '.9rem', color: '#495057' }}>
          <li>Текст: <code>&lt;Card&gt;Здравей&lt;/Card&gt;</code></li>
          <li>JSX елементи: <code>&lt;Card&gt;&lt;h1&gt;Заглавие&lt;/h1&gt;&lt;/Card&gt;</code></li>
          <li>Други компоненти: <code>&lt;Card&gt;&lt;Button /&gt;&lt;/Card&gt;</code></li>
          <li>Масив / числа / null: children може да бъде масив от елементи, число или null</li>
        </ul>
      </div>

      <div className="demo-label">Живо демо: Card компонент с различно children</div>
      <div className="demo-box">
        <Card>
          <h2 style={{ fontSize: '1.1rem', marginBottom: 4 }}>HTML тест</h2>
          <p style={{ color: '#495057', fontSize: '.9rem' }}>Основи на HTML езика</p>
        </Card>

        <Card>
          <div className="avatar-card">
            <div className="avatar">ИП</div>
            <div className="avatar-info">
              <h3>Иван Петров</h3>
              <p>Ученик, 11Б</p>
            </div>
            <div className="stat-row" style={{ marginLeft: 'auto', marginTop: 0 }}>
              <div className="stat">
                <div className="value">5.89</div>
                <div className="label">Среден успех</div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  )
}

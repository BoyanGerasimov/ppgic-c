const tableRows = [
  { dir: 'Родител → Дете',      mech: 'Props',           example: '<Card title="..." />' },
  { dir: 'Родител → Съдържание', mech: 'children',        example: '<Card><p>...</p></Card>' },
  { dir: 'Дете → Родител',      mech: 'Callback props',  example: '<Input onChange={fn} />' },
  { dir: 'Специализация',       mech: 'Композиция',      example: '<DangerBtn> = <Btn color="red">' },
]

const rules = [
  'Използвайте children за wrapper/layout компоненти – те стават гъвкави и преизползваеми.',
  'Callback props (с префикс on) са стандартният начин за комуникация от дете към родител.',
  'Предпочитайте композиция пред наследяване – създавайте специализирани компоненти, които обвиват общи.',
  '"Lifting state up" – държете state-а в най-близкия общ родител на компонентите, които го използват.',
]

export default function Summary() {
  return (
    <section className="section">
      <div className="section-number" style={{ background: '#495057' }}>∑</div>
      <h2>Обобщение</h2>
      <p className="subtitle">Механизми за комуникация между компоненти</p>

      <div style={{ overflowX: 'auto', marginBottom: 28 }}>
        <table className="summary-table">
          <thead>
            <tr>
              <th>Посока</th>
              <th>Механизъм</th>
              <th>Пример</th>
            </tr>
          </thead>
          <tbody>
            {tableRows.map(r => (
              <tr key={r.dir}>
                <td>{r.dir}</td>
                <td><span className="tag-pill">{r.mech}</span></td>
                <td><code style={{ fontSize: '.82rem' }}>{r.example}</code></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p style={{ fontWeight: 600, marginBottom: 12 }}>Основни правила</p>
      <ul className="rules-list">
        {rules.map((r, i) => (
          <li key={i}>
            <span className="rule-num">{i + 1}</span>
            <span>{r}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

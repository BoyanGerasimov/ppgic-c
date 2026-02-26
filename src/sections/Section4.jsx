import { useState } from 'react'

function EmailInput({ value, onChange }) {
  return (
    <div className="child-box">
      <label>Email:</label>
      <input
        type="text"
        value={value}
        placeholder="ivan@elsys.bg"
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  )
}

function ClassSelect({ value, onChange }) {
  return (
    <div className="child-box">
      <label>Клас:</label>
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="">-- изберете --</option>
        <option value="11A">11A</option>
        <option value="11Б">11Б</option>
        <option value="11В">11В</option>
        <option value="11Г">11Г</option>
      </select>
    </div>
  )
}

const code = `function EmailInput({ value, onChange }) {
  return (
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}

function Parent() {
  const [email, setEmail] = useState("");

  return (
    <div>
      <EmailInput value={email} onChange={setEmail} />
      <p>Получен email: {email}</p>
    </div>
  );
}`

export default function Section4() {
  const [email, setEmail] = useState('')
  const [klass, setKlass] = useState('')

  return (
    <section className="section">
      <div className="section-number">4</div>
      <h2>Callback pattern – дете към родител</h2>
      <p className="subtitle">
        Props текат надолу (родител → дете), но детето комуникира нагоре чрез callback функции.
      </p>

      <pre className="code-block">{code}</pre>

      <div style={{ background: '#e8f4fd', border: '1px solid #b3d9f7', borderRadius: 8, padding: '14px 18px', marginBottom: 20, fontSize: '.88rem' }}>
        <strong>Потокът на данни:</strong>
        <ol style={{ paddingLeft: 20, marginTop: 8, display: 'flex', flexDirection: 'column', gap: 4, color: '#495057' }}>
          <li>Родителят създава state и callback функция</li>
          <li>Подава callback-а като prop на детето</li>
          <li>Детето извиква callback-а при събитие (напр. промяна на input)</li>
          <li>State-ът на родителя се обновява → ре-рендер</li>
        </ol>
        <p style={{ marginTop: 8, color: '#495057' }}>
          <strong>Конвенция:</strong> Callback props започват с <code>on</code> префикс
          (<code>onChange</code>, <code>onClick</code>, <code>onSubmit</code>).
        </p>
      </div>

      <div className="demo-label">Живо демо: Callback от дете към родител</div>
      <div className="demo-box">
        <div className="callback-demo">
          <div className="parent-box">
            <h4>Parent компонент</h4>
            <EmailInput value={email} onChange={setEmail} />
            <ClassSelect value={klass} onChange={setKlass} />
            <div className="result-box">
              <strong>Получени данни в родителя:</strong>
              <div style={{ marginTop: 6 }}>
                Email: <strong>{email || '(празно)'}</strong>
                {' | '}
                Клас: <strong>{klass || '(не е избран)'}</strong>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div style={{ marginTop: 20, background: '#f8f9fa', border: '1px solid #e9ecef', borderRadius: 8, padding: '14px 18px', fontSize: '.88rem' }}>
        <strong>Защо state е в родителя, а не в детето?</strong>
        <p style={{ marginTop: 6, color: '#495057', lineHeight: 1.6 }}>
          Това се нарича <em>"lifting state up"</em> – когато няколко компонента трябва да споделят
          едни и същи данни, state-ът се премества в най-близкия общ родител. Така родителят е
          "единият източник на истина" (single source of truth), а децата само показват и
          променят данните чрез callbacks.
        </p>
      </div>
    </section>
  )
}

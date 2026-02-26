import { useState } from 'react'

const INITIAL_STUDENTS = [
  { id: 1, name: 'Иван Петров',    email: 'ivan@elsys.bg' },
  { id: 2, name: 'Мария Иванова',  email: 'maria@elsys.bg' },
  { id: 3, name: 'Георги Димитров', email: 'georgi@elsys.bg' },
]

function StudentRow({ student, onEdit, onMessage, onDelete }) {
  return (
    <div className="student-row">
      <div className="student-info">
        <div className="name">{student.name}</div>
        <div className="email">{student.email}</div>
      </div>
      <button className="btn-edit" onClick={() => onEdit(student)}>Редакция</button>
      <button className="btn-msg"  onClick={() => onMessage(student)}>Съобщение</button>
      <button className="btn-del"  onClick={() => onDelete(student)}>Изтрий</button>
    </div>
  )
}

const code = `function StudentRow({ student, onEdit, onMessage, onDelete }) {
  return (
    <div className="student-row">
      <span>{student.name}</span>
      <button onClick={() => onEdit(student)}>Редакция</button>
      <button onClick={() => onMessage(student)}>Съобщение</button>
      <button onClick={() => onDelete(student)}>Изтрий</button>
    </div>
  );
}`

export default function Section5() {
  const [students, setStudents] = useState(INITIAL_STUDENTS)
  const [log, setLog] = useState(null)

  function handleEdit(s)    { setLog({ type: 'edit',    msg: `Редакция на ${s.name}` }) }
  function handleMessage(s) { setLog({ type: 'msg',     msg: `Съобщение до ${s.name}` }) }
  function handleDelete(s)  {
    setLog({ type: 'del', msg: `Изтрит: ${s.name}` })
    setStudents(prev => prev.filter(x => x.id !== s.id))
  }

  const typeColor = { edit: '#017ae0', msg: '#00bc89', del: '#ff5241' }

  return (
    <section className="section">
      <div className="section-number">5</div>
      <h2>Множество callbacks</h2>
      <p className="subtitle">
        Компонент може да приема множество callback props, всеки за различно действие.
      </p>

      <pre className="code-block">{code}</pre>

      <div className="demo-label">Живо демо: StudentRow с 3 callbacks</div>
      <div className="demo-box">
        {students.length === 0 ? (
          <div style={{ textAlign: 'center', color: '#adb5bd', padding: '20px 0', fontSize: '.9rem' }}>
            Няма ученици.{' '}
            <button
              style={{ background: 'none', border: 'none', color: '#017ae0', cursor: 'pointer', fontWeight: 600 }}
              onClick={() => { setStudents(INITIAL_STUDENTS); setLog(null) }}
            >
              Върни списъка
            </button>
          </div>
        ) : (
          students.map(s => (
            <StudentRow
              key={s.id}
              student={s}
              onEdit={handleEdit}
              onMessage={handleMessage}
              onDelete={handleDelete}
            />
          ))
        )}
        <div className="action-log">
          {log
            ? <><span style={{ color: typeColor[log.type] }}>▶</span> {log.msg}</>
            : 'Натиснете бутон, за да видите callback-а в действие…'
          }
        </div>
      </div>
    </section>
  )
}

import { useState } from 'react'

const INITIAL_TODOS = [
  { id: 1, text: 'Научи useState',          done: true  },
  { id: 2, text: 'Разбери children prop',   done: true  },
  { id: 3, text: 'Направи TodoApp',         done: false },
  { id: 4, text: 'Упражнения за композиция', done: false },
]

function TodoInput({ onAdd }) {
  const [text, setText] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (!text.trim()) return
    onAdd(text.trim())
    setText('')
  }

  return (
    <form className="todo-input-row" onSubmit={handleSubmit}>
      <input
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Нова задача..."
      />
      <button type="submit" className="todo-add-btn">Добави</button>
    </form>
  )
}

function TodoList({ children }) {
  return (
    <div className="todo-list">
      <div className="todo-list-label">Задачи</div>
      {children}
    </div>
  )
}

function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <div className={`todo-item${todo.done ? ' done' : ''}`}>
      <div
        className={`todo-checkbox${todo.done ? ' checked' : ''}`}
        onClick={() => onToggle(todo.id)}
        role="checkbox"
        aria-checked={todo.done}
        tabIndex={0}
        onKeyDown={e => e.key === ' ' && onToggle(todo.id)}
      >
        {todo.done && '✓'}
      </div>
      <span className="todo-text">{todo.text}</span>
      <button className="todo-delete" onClick={() => onDelete(todo.id)}>✕</button>
    </div>
  )
}

function TodoStats({ todos }) {
  const total     = todos.length
  const done      = todos.filter(t => t.done).length
  const remaining = total - done
  const pct       = total === 0 ? 0 : Math.round((done / total) * 100)

  return (
    <div className="todo-stats">
      <div className="todo-stat"><div className="val">{total}</div><div className="lbl">Всичко</div></div>
      <div className="todo-stat"><div className="val" style={{ color: '#00bc89' }}>{done}</div><div className="lbl">Готови</div></div>
      <div className="todo-stat"><div className="val" style={{ color: '#ffa807' }}>{remaining}</div><div className="lbl">Оставащи</div></div>
      <div className="todo-stat">
        <div className="val" style={{ color: '#017ae0' }}>{pct}%</div>
        <div className="lbl">Прогрес</div>
        <div className="progress-bar-wrap">
          <div className="progress-bar-fill" style={{ width: `${pct}%` }} />
        </div>
      </div>
    </div>
  )
}

function TodoApp() {
  const [todos, setTodos] = useState(INITIAL_TODOS)
  let nextId = todos.length ? Math.max(...todos.map(t => t.id)) + 1 : 1

  function handleAdd(text) {
    setTodos(prev => [...prev, { id: nextId++, text, done: false }])
  }
  function handleToggle(id) {
    setTodos(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t))
  }
  function handleDelete(id) {
    setTodos(prev => prev.filter(t => t.id !== id))
  }

  return (
    <div className="todo-app">
      <div className="todo-header"><h3>Моите задачи</h3></div>
      <TodoInput onAdd={handleAdd} />
      <TodoList>
        {todos.map(todo => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={handleToggle}
            onDelete={handleDelete}
          />
        ))}
      </TodoList>
      <TodoStats todos={todos} />
    </div>
  )
}

const arch = [
  { name: 'TodoApp',   desc: 'главен компонент, държи цялото state', color: '#017ae0' },
  { name: 'TodoInput', desc: 'форма за добавяне (callback: onAdd)',  color: '#00bc89' },
  { name: 'TodoList',  desc: 'wrapper, рендерира children (списък от задачи)', color: '#ffa807' },
  { name: 'TodoItem',  desc: 'една задача (callbacks: onToggle, onDelete)',     color: '#ff5241' },
  { name: 'TodoStats', desc: 'статистики (props: масив от todos)',   color: '#6c7086' },
]

export default function Section6() {
  return (
    <section className="section">
      <div className="section-number">6</div>
      <h2>Пълен пример: TodoApp</h2>
      <p className="subtitle">
        Архитектура с 5 компонента, всеки с ясна роля.
      </p>

      <div style={{ marginBottom: 20 }}>
        <p style={{ fontWeight: 600, marginBottom: 10 }}>Архитектура на TodoApp</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {arch.map(a => (
            <div key={a.name} style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '10px 14px',
              background: '#fff',
              border: `1px solid ${a.color}33`,
              borderLeft: `4px solid ${a.color}`,
              borderRadius: 8,
              fontSize: '.88rem',
            }}>
              <code style={{ color: a.color, fontWeight: 700, minWidth: 100 }}>{a.name}</code>
              <span style={{ color: '#495057' }}>{a.desc}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="demo-label">Живо демо: TodoApp</div>
      <TodoApp />
    </section>
  )
}

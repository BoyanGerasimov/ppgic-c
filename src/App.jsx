import Section1 from './sections/Section1.jsx'
import Section2 from './sections/Section2.jsx'
import Section3 from './sections/Section3.jsx'
import Section4 from './sections/Section4.jsx'
import Section5 from './sections/Section5.jsx'
import Section6 from './sections/Section6.jsx'
import Section7 from './sections/Section7.jsx'
import Summary  from './sections/Summary.jsx'

export default function App() {
  return (
    <div className="page">
      <header className="page-header">
        <h1>React – children &amp; callbacks</h1>
        <p>Композиция на компоненти и комуникация между тях</p>
      </header>

      <Section1 />
      <hr className="section-divider" />
      <Section2 />
      <hr className="section-divider" />
      <Section3 />
      <hr className="section-divider" />
      <Section4 />
      <hr className="section-divider" />
      <Section5 />
      <hr className="section-divider" />
      <Section6 />
      <hr className="section-divider" />
      <Section7 />
      <hr className="section-divider" />
      <Summary />
    </div>
  )
}

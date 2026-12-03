import { Calculator } from './components/calculator/Calculator'
import { BottomNote } from './components/layout/BottomNote'
import { PageIntro } from './components/layout/PageIntro'
import { SiteFooter } from './components/layout/SiteFooter'
import { SiteHeader } from './components/layout/SiteHeader'

function App() {
  return (
    <div className="app-shell">
      <SiteHeader />
      <main className="page-wrap">
        <PageIntro />
        <Calculator />
        <BottomNote />
      </main>
      <SiteFooter />
    </div>
  )
}

export default App

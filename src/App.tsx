import { App as LandingApp } from './pages/landing/App'
import { LanguageProvider } from './context/LanguageContext'
import './index.css'

function App() {
  return (
    <LanguageProvider>
      <LandingApp />
    </LanguageProvider>
  )
}

export default App

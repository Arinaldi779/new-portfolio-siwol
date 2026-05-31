import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Splash from './pages/Splash'
import Home from './pages/Home'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Full screen entry point */}
        <Route path="/" element={<Splash />} />
        
        {/* Main App Route containing all sections wrapped in Layout */}
        <Route path="/home" element={<Layout><Home /></Layout>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App

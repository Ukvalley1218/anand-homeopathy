import { Routes, Route } from 'react-router-dom'
import Home from './pages/HomePage'
import Checkout from './pages/CheckOut'
import { LeadModalProvider } from './context/LeadModalContext'
import LeadModalForm from './components/14_leadModalForm/LeadModalForm'
import Success from "./pages/Success"
import PrivacyPolicy from './pages/PrivacyPolicy'
import TermsAndConditions from './pages/TermsConditions'
import TrustAndSafety from './pages/TrustAndSafety'

const App = () => {
  
  return (
    <LeadModalProvider>
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/success" element={<Success />} />
        <Route path='/privacy-policy' element={<PrivacyPolicy />}/>
        <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
        <Route path="/trust-safety" element={<TrustAndSafety />}/>
      </Routes>

      {/* GLOBAL MODAL */}
      <LeadModalForm />
    

    </LeadModalProvider>
  )
}

export default App

import { Routes, Route, useLocation } from 'react-router-dom'
import Home from '../pages/Home'
import Services from '../pages/Services'
import About from '../pages/About'
import Pricing from '../pages/Pricing'
import Cases from '../pages/Cases'
import Contacts from '../pages/Contacts'
import FAQ from '../pages/FAQ'

export default function AnimatedRoutes() {
  const location = useLocation()

  return (
    <div key={location.pathname} className="route-transition">
      <style>{`
        @keyframes routeEnter {
          from {
            opacity: 0;
            transform: translateY(10px);
            filter: blur(6px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
            filter: blur(0);
          }
        }
        .route-transition {
          animation: routeEnter 420ms cubic-bezier(0.2, 0.8, 0.2, 1) both;
        }
        @media (prefers-reduced-motion: reduce) {
          .route-transition {
            animation: none;
          }
        }
      `}</style>

      <Routes location={location}>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/about" element={<About />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/cases" element={<Cases />} />
        <Route path="/contacts" element={<Contacts />} />
        <Route path="/faq" element={<FAQ />} />
      </Routes>
    </div>
  )
}













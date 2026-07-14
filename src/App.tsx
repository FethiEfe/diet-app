import { NavLink, Route, Routes } from 'react-router-dom'
import Today from './pages/Today'
import Meals from './pages/Meals'
import Products from './pages/Products'
import WeekTemplate from './pages/WeekTemplate'
import Settings from './pages/Settings'
import Login from './pages/Login'

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `px-3 py-2 rounded-md text-sm font-medium ${
    isActive ? 'bg-neutral-900 text-white' : 'text-neutral-600 hover:bg-neutral-100'
  }`

function App() {
  return (
    <div className="min-h-svh flex flex-col">
      <header className="border-b border-neutral-200">
        <nav className="max-w-3xl mx-auto flex items-center gap-1 px-4 py-3">
          <NavLink to="/" end className={navLinkClass}>
            Today
          </NavLink>
          <NavLink to="/meals" className={navLinkClass}>
            Meals
          </NavLink>
          <NavLink to="/products" className={navLinkClass}>
            Products
          </NavLink>
          <NavLink to="/week-template" className={navLinkClass}>
            Week Template
          </NavLink>
          <NavLink to="/settings" className={navLinkClass}>
            Settings
          </NavLink>
        </nav>
      </header>

      <main className="max-w-3xl mx-auto w-full flex-1 px-4 py-6">
        <Routes>
          <Route path="/" element={<Today />} />
          <Route path="/meals" element={<Meals />} />
          <Route path="/products" element={<Products />} />
          <Route path="/week-template" element={<WeekTemplate />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </main>
    </div>
  )
}

export default App

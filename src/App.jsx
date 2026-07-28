
import { NavBar } from "./components/NavBar"
import { Footer } from "./components/Footer"
import { Outlet } from "react-router"

export function App() {
  return (
    <div className="app-wrapper">
      <NavBar />
      <main className="main-content">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
import { Outlet } from 'react-router-dom'
import { Footer } from '../components/chrome/Footer'
import { Header } from '../components/chrome/Header'
import { ScrollToTop } from '../components/chrome/ScrollToTop'

export function SiteLayout() {
  return (
    <div className="flex min-h-svh flex-col bg-surface text-on-surface font-body">
      <ScrollToTop />
      <a
        href="#main-content"
        className="absolute left-4 top-4 z-[60] -translate-y-16 rounded bg-primary px-4 py-2 font-label text-label-lg text-on-primary transition focus:translate-y-0"
      >
        Skip to main content
      </a>
      <Header />
      <main id="main-content" className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

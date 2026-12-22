import { Footer } from './components/layout/Footer'
import { Navbar } from './components/layout/Navbar'
import { AboutPreview } from './components/sections/AboutPreview'
import { Hero } from './components/sections/Hero'
import { Introduction } from './components/sections/Introduction'
import {
  aboutPreviewContent,
  footerContent,
  introContent,
  navItems,
  siteIdentity,
} from './data/site'

/**
 * Main application shell assembling the Phase 2 portfolio sections.
 * Content lives in src/data/site.ts so components stay clean and reusable.
 */
function App() {
  return (
    <div className="flex min-h-screen flex-col bg-paper text-ink">
      <Navbar brandName={siteIdentity.brandName} items={navItems} />

      <main className="flex-1">
        <Hero identity={siteIdentity} />
        <Introduction content={introContent} />
        <AboutPreview content={aboutPreviewContent} />
      </main>

      <Footer
        identity={siteIdentity}
        navItems={navItems}
        content={footerContent}
      />
    </div>
  )
}

export default App

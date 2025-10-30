import { ArrowUp } from "lucide-react"
import { useEffect, useState } from "react"

export default function AboutappDost() {
  const [showScroll, setShowScroll] = useState(0)

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  useEffect(() => {
    const handleScroll = () => {
      setShowScroll(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <main className="min-h-screen bg-white lg:-mt-25 scroll-smooth">
      {/* Hero Section */}
      <section className="relative flex flex-col items-center justify-center px-4 py-10 md:py-32">
        {/* Badge */}
        <div className="mb-8 inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2">
          <svg className="h-4 w-4 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10.5 1.5H5.75a2 2 0 0 0-2 2v12.5a2 2 0 0 0 2 2h8.5a2 2 0 0 0 2-2V8.5m-7-7 7 7m0 0V3.5m0 5V1.5" />
          </svg>
          <span className="text-sm font-semibold text-blue-600">ABOUT APPPOST</span>
        </div>

        {/* Main Headline */}
        <div className="p-2 text-center mb-6">
          <h1 className="font-extrabold">
            {/* --- First Line --- */}
            <span className="inline lg:text-6xl md:text-4xl text-gray-900">
              Your Trusted Partner for{' '}
              <span className="text-indigo-600">Complete</span>
            </span>
            {/* --- Second Line (with gradient) --- */}
            <span className="block lg:text-6xl md:text-5xl mt-2 font-extrabold bg-gradient-to-r from-indigo-600 via-purple-600 to-purple-700 bg-clip-text text-transparent">
              Digital Transformation
            </span>
          </h1>
        </div>
        {/* Description */}
        <p className="mb-8 max-w-4xl text-center text-lg text-gray-600 leading-relaxed lg:text-2xl">
          AppDost is your trusted partner for complete digital transformation. We are a dynamic, innovation-driven IT
          solutions provider specializing in turning visionary ideas into powerful, market-ready products. Our mission
          is to empower businesses with cutting-edge technology solutions that drive growth, enhance user experiences,
          and create lasting digital impact.
        </p>

        {/* Scroll to Top Button */}
        {
          showScroll > 1303 && <button
          onClick={scrollToTop}
          className="fixed z-10 bottom-23 right-8 flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-white shadow-lg transition-all hover:bg-blue-700 hover:shadow-xl"
          aria-label="Scroll to top"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
        }
        
      </section>
    </main>
  )
}

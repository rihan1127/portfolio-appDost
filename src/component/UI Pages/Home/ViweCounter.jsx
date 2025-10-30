import { Rocket, Laptop, Smartphone,Target } from "lucide-react"

export default function ViewCounter() {

  return (
    <>
      {/* Animated gradient background elements */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8  lg:-py-[10vw] mb-20">
        <div className="bg-white rounded-3xl lg:p-18 shadow-2xl border border-slate-100 lg:-mt-8 relative md:-mt-5 py-12 px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Web Projects Stat */}
            <div className="flex flex-col items-center text-center">
              <div className="mb-6 p-4 bg-slate-100 rounded-xl">
                <Laptop className="w-8 h-8 text-slate-900" />
              </div>
              <h3 className="text-5xl font-bold text-purple-600 mb-2">10+</h3>
              <p className="text-sm font-semibold text-slate-500 tracking-wide">WEB PROJECTS</p>
            </div>

            {/* Android Apps Stat */}
            <div className="flex flex-col items-center text-center">
              <div className="mb-6 p-4 bg-blue-100 rounded-xl">
                <Smartphone className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-5xl font-bold text-purple-600 mb-2">4+</h3>
              <p className="text-sm font-semibold text-slate-500 tracking-wide">ANDROID APPS</p>
            </div>

            {/* CRM Project Stat */}
            <div className="flex flex-col items-center text-center">
              <div className="mb-6 p-4 bg-orange-100 rounded-xl">
                <Target className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-5xl font-bold text-purple-600 mb-2">1</h3>
              <p className="text-sm font-semibold text-slate-500 tracking-wide">CRM PROJECT</p>
            </div>

            {/* Founded Year Stat */}
            <div className="flex flex-col items-center text-center">
              <div className="mb-6 p-4 bg-blue-100 rounded-xl">
                <Rocket className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-5xl font-bold text-purple-600 mb-2">2025</h3>
              <p className="text-sm font-semibold text-slate-500 tracking-wide">FOUNDED YEAR</p>
            </div>
          </div>
      </div>
      </div>
    </>
  )
}

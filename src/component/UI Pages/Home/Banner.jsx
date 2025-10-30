import { ArrowRight, Rocket, Laptop, Smartphone, Zap, CheckCircle, Shield, Clock } from "lucide-react"

export default function Banner() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-purple-50 to-blue-50 overflow-hidden scroll-smooth">
      {/* Animated gradient background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div
          className="absolute top-1/3 right-0 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"
          style={{ animationDelay: "2s" }}
        ></div>
        <div
          className="absolute bottom-0 left-1/2 w-96 h-96 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"
          style={{ animationDelay: "4s" }}
        ></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Section */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white rounded-full px-4 py-2 shadow-sm border border-slate-100">
              <Rocket className="w-5 h-5 text-blue-600" />
              <span className="text-sm font-medium text-slate-700">Complete IT Solution Provider Since 2025</span>
            </div>

            {/* Headline */}
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-6xl font-bold text-balance">
                <span className="text-slate-900">Transform Your </span>
                <span className="text-purple-600">Ideas</span>
                <span className="text-slate-900"> Into </span>
                <span className="text-purple-600">Digital</span>
                <br />
                <span className="text-purple-600">Reality</span>
              </h1>
            </div>

            {/* Description */}
            <p className="text-lg text-slate-600 leading-relaxed max-w-md">
              Your trusted partner for comprehensive IT solutions. From mobile apps to enterprise software, we bring
              innovation and excellence to every project with our expert team of developers.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 hover:scale-105">
                Explore Our Services
                <ArrowRight className="w-5 h-5" />
              </button>
              <button className="inline-flex items-center justify-center gap-2 bg-white text-slate-900 px-8 py-3 rounded-lg font-semibold border border-slate-200 hover:shadow-lg transition-all duration-300 hover:bg-slate-50">
                Get Free Consultation
              </button>
            </div>

            {/* Feature Pills */}
            <div className="flex flex-wrap gap-3 pt-4">
              <div className="inline-flex items-center gap-2 bg-white rounded-full px-4 py-2 shadow-sm border border-slate-100">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span className="text-sm font-medium text-slate-700">100% Client Satisfaction</span>
              </div>
              <div className="inline-flex items-center gap-2 bg-white rounded-full px-4 py-2 shadow-sm border border-slate-100">
                <Shield className="w-4 h-4 text-blue-600" />
                <span className="text-sm font-medium text-slate-700">Secure & Scalable</span>
              </div>
              <div className="inline-flex items-center gap-2 bg-white rounded-full px-4 py-2 shadow-sm border border-slate-100">
                <Clock className="w-4 h-4 text-orange-600" />
                <span className="text-sm font-medium text-slate-700">24/7 Support</span>
              </div>
            </div>
          </div>

          {/* Right Section - Feature Cards */}
          <div className="relative h-96 lg:h-full">
            {/* Web Development Card */}
            <div className="absolute top-0 right-0 bg-white rounded-2xl p-6 shadow-lg border border-slate-100 w-64 hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-center gap-3 mb-3">
                <div className="bg-slate-900 text-white p-3 rounded-lg">
                  <Laptop className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-semibold text-slate-900">Web Development</p>
                  <p className="text-sm text-purple-600 font-semibold">+10 Projects</p>
                </div>
              </div>
            </div>

            {/* Mobile Apps Card */}
            <div className="absolute top-40 right-32 bg-white rounded-2xl p-6 shadow-lg border border-slate-100 w-64 hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-center gap-3 mb-3">
                <div className="bg-slate-900 text-white p-3 rounded-lg">
                  <Smartphone className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-semibold text-slate-900">Mobile Apps</p>
                  <p className="text-sm text-purple-600 font-semibold">+4 Apps</p>
                </div>
              </div>
            </div>

            {/* Fast Delivery Card */}
            <div className="absolute bottom-20 right-0 bg-white rounded-2xl p-6 shadow-lg border border-slate-100 w-64 hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-center gap-3 mb-3">
                <div className="bg-yellow-400 text-slate-900 p-3 rounded-lg">
                  <Zap className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-semibold text-slate-900">Fast Delivery</p>
                  <p className="text-sm text-purple-600 font-semibold">On Time</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Viewing Counter */}
        <div className="fixed bottom-5 right-6 bg-white rounded-full px-6 py-3 shadow-lg border border-slate-100 flex items-center gap-4 md:z-50 sm:z-50 z-100">
          <div className="flex -space-x-2">
            <div className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-400 to-blue-400 border-2 border-white flex items-center justify-center text-xs font-bold text-white">
              👤
            </div>
          </div>
          <div>
            <p className="font-bold text-slate-900">21</p>
            <p className="text-xs text-slate-600">people viewing now</p>
          </div>
        </div>
      </div>
    </main>
  )
}

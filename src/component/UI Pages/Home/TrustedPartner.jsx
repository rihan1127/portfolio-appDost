import { aboutFeatures, stats } from "../../../Object Data/TrustedPartnerData.jsx"

export default function TrustedPartner() {
  
  return (
    <main className="min-h-screen bg-white lg:-mt-25">   
      {/* About AppDost Section with Features and Stats */}
      <section className="relative bg-gray-50 px-4 py-20 md:py-32">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-12 md:grid-cols-2 md:gap-16 lg:gap-20">
            {/* Left Side - Features */}
            <div className="flex flex-col justify-center">
              {/* Badge */}
              <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-full bg-blue-50 px-4 py-2 animate-fade-in">
                <span className="text-xs font-semibold text-blue-600">ABOUT APPPOST</span>
              </div>

              {/* Headline */}
              <h2 className="mb-6 text-3xl font-bold leading-tight text-gray-900 md:text-4xl lg:text-5xl animate-fade-in animation-delay-100">
                Your Trusted Partner for <span className="text-blue-600">Complete Digital</span> Transformation
              </h2>

              {/* Description */}
              <p className="mb-8 text-gray-600 leading-relaxed animate-fade-in animation-delay-200">
                AppDost is your partner for complete digital transformation. Founded in 2025, we are a full-service IT
                solutions provider specializing in turning innovative ideas into powerful, market-ready products. Our
                expertise spans the entire development lifecycle, from intuitive UX/UI design to robust software
                development.
              </p>

              {/* Features List */}
              <div className="mb-8 space-y-6">
                {aboutFeatures.map((feature, index) => (
                  <div
                    key={index}
                    className="flex gap-4 animate-fade-in"
                    style={{ animationDelay: `${300 + index * 100}ms` }}
                  >
                    <div className="flex-shrink-0 text-3xl">{feature.icon}</div>
                    <div>
                      <h3 className="mb-1 font-bold text-gray-900">{feature.title}</h3>
                      <p className="text-sm text-gray-600">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* CTA Button */}
              <button className="w-fit rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3 font-semibold text-white transition-all duration-300 hover:shadow-lg hover:shadow-blue-600/50 hover:scale-105 animate-fade-in animation-delay-300">
                Discover Our Services →
              </button>
            </div>

            {/* Right Side - Stats Grid */}
            <div className="grid gap-6 sm:grid-cols-2">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className={`group rounded-2xl ${stat.color} p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-2 animate-fade-in`}
                  style={{ animationDelay: `${300 + index * 100}ms` }}
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-white">
                    <span className={`text-xl ${stat.iconColor}`}>{stat.icon}</span>
                  </div>
                  <div className="text-3xl font-bold text-gray-900 mb-1">{stat.number}</div>
                  <p className="text-sm font-medium text-gray-700">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

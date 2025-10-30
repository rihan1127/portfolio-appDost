import { ArrowUp, Users } from "lucide-react"
import { useState } from "react"

export default function ProjectFeature() {
  const [showScroll, setShowScroll] = useState(false)

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }


  const projects = [
    {
      id: 1,
      title: "BEU Mate - Bihar Engineering",
      category: "AI-Powered Educational Platform",
      description:
        "An AI-powered study companion for B.Tech students offering personalized learning, career guidance, and placement preparation.",
      image: "bg-gradient-to-br from-blue-600 to-blue-800",
      icon: "🎓",
      tags: ["React Native", "Node.js", "AI/ML"],
      buttons: [
        { label: "Play Store", variant: "green" },
        { label: "Website", variant: "purple" },
      ],
    },
    {
      id: 2,
      title: "Devskilquest",
      category: "Educational Platform",
      description:
        "An interactive learning platform designed for aspiring developers to master coding skills through hands-on projects and real-world challenges.",
      image: "bg-gradient-to-br from-purple-500 to-purple-700",
      icon: "💻",
      tags: ["Next.js", "TypeScript", "PostgreSQL"],
      buttons: [{ label: "Website", variant: "purple" }],
    },
    {
      id: 3,
      title: "The Weddings Chapter",
      category: "Wedding Planning Portal",
      description:
        "A premium wedding planning platform connecting couples with vendors, venues, and services. Features vendor management and comprehensive planning tools.",
      image: "bg-gradient-to-br from-red-900 to-red-700",
      icon: "💍",
      tags: ["PHP", "Laravel", "MySQL"],
      buttons: [{ label: "Website", variant: "purple" }],
    },
  ]

  return (
    <main className="min-h-screen bg-white">

      <section className="relative bg-white px-4 py-20 md:py-32">
        <div className="mx-auto max-w-6xl">
          {/* Section Header */}
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-4xl font-bold text-gray-900 md:text-5xl animate-fade-in">Our Featured Projects</h2>
            <div className="mx-auto mb-6 h-1 w-16 bg-blue-600"></div>
            <p className="text-lg text-gray-600 animate-fade-in animation-delay-100">
              Real solutions for real businesses - explore our successful projects
            </p>
          </div>

          {/* Projects Grid */}
          <div className="mb-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => (
              <div
                key={project.id}
                className="group animate-fade-in overflow-hidden rounded-2xl bg-white shadow-lg transition-all duration-300 hover:shadow-2xl hover:-translate-y-2"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                {/* Project Image/Icon Area */}
                <div className={`relative h-48 ${project.image} flex items-center justify-center overflow-hidden`}>
                  <div className="text-6xl transition-transform duration-300 group-hover:scale-110">{project.icon}</div>
                  {/* Overlay on hover */}
                  <div className="absolute inset-0 bg-black/0 transition-all duration-300 group-hover:bg-black/10"></div>
                </div>

                {/* Card Content */}
                <div className="p-6">
                  {/* Category Badge */}
                  <div className="mb-3 inline-block rounded-full bg-blue-50 px-3 py-1">
                    <span className="text-xs font-semibold text-blue-600">{project.category}</span>
                  </div>

                  {/* Title */}
                  <h3 className="mb-2 text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="mb-4 text-sm text-gray-600 leading-relaxed line-clamp-3">{project.description}</p>

                  {/* Tech Stack Tags */}
                  <div className="mb-6 flex flex-wrap gap-2">
                    {project.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700 transition-colors group-hover:bg-blue-100 group-hover:text-blue-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    {project.buttons.map((button, btnIndex) => (
                      <button
                        key={btnIndex}
                        className={`flex-1 rounded-lg px-4 py-2 text-sm font-semibold transition-all duration-300 ${
                          button.variant === "green"
                            ? "bg-green-500 text-white hover:bg-green-600 hover:shadow-lg"
                            : "bg-blue-600 text-white hover:bg-blue-700 hover:shadow-lg"
                        }`}
                      >
                        {button.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* View All Projects Button */}
          <div className="flex justify-center animate-fade-in animation-delay-300">
            <button className="rounded-full bg-blue-600 px-8 py-3 font-semibold text-white transition-all duration-300 hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-600/50">
              View All Projects →
            </button>
          </div>
        </div>
      </section>
      
    </main>
  )
}

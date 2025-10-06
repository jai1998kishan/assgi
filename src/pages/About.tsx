import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

export default function About() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-72 h-72 bg-white/10 rounded-full mix-blend-overlay filter blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full mix-blend-overlay filter blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="relative container mx-auto px-6 text-center">
          <div
            className={`transform transition-all duration-1000 ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-10 opacity-0"
            }`}
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">
              About Us
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
              We're a passionate team dedicated to creating exceptional digital
              experiences that make a difference in people's lives.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div
              className={`transform transition-all duration-1000 delay-200 ${
                isVisible
                  ? "translate-x-0 opacity-100"
                  : "-translate-x-10 opacity-0"
              }`}
            >
              <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-800 to-blue-600 bg-clip-text text-transparent mb-6">
                Our Story
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Founded in 2020, we started as a small team of developers with a
                big vision: to create software that not only solves problems but
                also inspires innovation.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Today, we've grown into a diverse team of designers, developers,
                and strategists working together to build the future of digital
                experiences.
              </p>

              <div className="flex flex-wrap gap-4">
                <div className="bg-blue-500 text-white px-6 py-3 rounded-xl font-semibold transform hover:scale-105 transition-all duration-300 cursor-pointer">
                  🎯 Our Mission
                </div>
                <div className="bg-purple-500 text-white px-6 py-3 rounded-xl font-semibold transform hover:scale-105 transition-all duration-300 cursor-pointer">
                  🌟 Our Vision
                </div>
              </div>
            </div>

            <div
              className={`transform transition-all duration-1000 delay-400 ${
                isVisible
                  ? "translate-x-0 opacity-100"
                  : "translate-x-10 opacity-0"
              }`}
            >
              <div className="bg-gradient-to-br from-blue-400 to-purple-500 rounded-3xl p-8 shadow-2xl transform hover:scale-105 transition-transform duration-500">
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                  <div className="grid grid-cols-3 gap-4 text-center text-white">
                    {[
                      { number: "50+", label: "Projects" },
                      { number: "10K+", label: "Users" },
                      { number: "99%", label: "Satisfaction" },
                      { number: "24/7", label: "Support" },
                      { number: "15+", label: "Team Members" },
                      { number: "3", label: "Years" },
                    ].map((stat, index) => (
                      <div
                        key={index}
                        className="transform hover:scale-110 transition-transform duration-300"
                      >
                        <div className="text-2xl font-bold">{stat.number}</div>
                        <div className="text-blue-100 text-sm">
                          {stat.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white/50 backdrop-blur-sm">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-800 to-blue-600 bg-clip-text text-transparent mb-6">
              Our Values
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: "💡",
                title: "Innovation",
                description:
                  "We constantly push boundaries and explore new possibilities to deliver cutting-edge solutions.",
                color: "from-yellow-400 to-orange-500",
              },
              {
                icon: "🤝",
                title: "Collaboration",
                description:
                  "We believe great things happen when diverse minds work together towards a common goal.",
                color: "from-blue-400 to-cyan-500",
              },
              {
                icon: "🎯",
                title: "Excellence",
                description:
                  "We're committed to delivering the highest quality in every project we undertake.",
                color: "from-green-400 to-teal-500",
              },
              {
                icon: "❤️",
                title: "Passion",
                description:
                  "We love what we do, and it shows in the energy and dedication we bring to our work.",
                color: "from-red-400 to-pink-500",
              },
              {
                icon: "🌱",
                title: "Growth",
                description:
                  "We're always learning, evolving, and adapting to stay ahead in a rapidly changing world.",
                color: "from-purple-400 to-indigo-500",
              },
              {
                icon: "🔒",
                title: "Integrity",
                description:
                  "We build trust through transparency, honesty, and ethical business practices.",
                color: "from-gray-400 to-blue-500",
              },
            ].map((value, index) => (
              <div
                key={index}
                className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 border border-gray-100"
              >
                <div
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${value.color} flex items-center justify-center text-2xl mb-6 transform group-hover:scale-110 transition-transform duration-300`}
                >
                  {value.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-800 to-blue-600 bg-clip-text text-transparent mb-6">
              Meet Our Team
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The brilliant minds behind our success
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                name: "Sarah Chen",
                role: "CEO & Founder",
                image: "👩‍💼",
                bio: "Visionary leader with 10+ years in tech",
                color: "from-pink-400 to-rose-500",
              },
              {
                name: "Marcus Johnson",
                role: "CTO",
                image: "👨‍💻",
                bio: "Tech innovator and solution architect",
                color: "from-blue-400 to-cyan-500",
              },
              {
                name: "Elena Rodriguez",
                role: "Design Director",
                image: "👩‍🎨",
                bio: "Creative mind behind beautiful experiences",
                color: "from-purple-400 to-indigo-500",
              },
              {
                name: "David Kim",
                role: "Lead Developer",
                image: "👨‍🔧",
                bio: "Code wizard and problem solver",
                color: "from-green-400 to-teal-500",
              },
            ].map((member, index) => (
              <div
                key={index}
                className="group text-center bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 border border-gray-100"
              >
                <div
                  className={`w-24 h-24 rounded-2xl bg-gradient-to-r ${member.color} flex items-center justify-center text-3xl mx-auto mb-6 transform group-hover:scale-110 transition-transform duration-300 shadow-lg`}
                >
                  {member.image}
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  {member.name}
                </h3>
                <div className="text-blue-600 font-semibold mb-3">
                  {member.role}
                </div>
                <p className="text-gray-600 text-sm">{member.bio}</p>

                <div className="flex justify-center space-x-3 mt-4">
                  {["💼", "🐦", "📷"].map((social, idx) => (
                    <div
                      key={idx}
                      className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center text-sm hover:bg-blue-100 transform hover:scale-110 transition-all duration-300 cursor-pointer"
                    >
                      {social}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Work Together?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Let's discuss how we can help bring your ideas to life
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-2xl"
            >
              Get In Touch
            </Link>
            <Link
              to="/"
              className="border-2 border-white text-white hover:bg-white/10 px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-105"
            >
              View Our Work
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

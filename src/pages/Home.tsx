import { useState, useEffect } from "react";
import {
  Rocket,
  Zap,
  Sparkles,
  Palette,
  Wrench,
  Smartphone,
  Settings,
  MessageCircle,
  ArrowRight,
  ChevronRight,
  Play,
} from "lucide-react";

export default function Home() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeFeature, setActiveFeature] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    setIsVisible(true);

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % 3);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-slate-900 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute w-[450px] h-[450px] bg-blue-500/20 rounded-full blur-3xl animate-pulse"
          style={{
            top: `${20 + mousePosition.y * 20}%`,
            right: `${10 + mousePosition.x * 10}%`,
          }}
        ></div>
        <div
          className="absolute w-[450px] h-[450px] bg-purple-500/20 rounded-full blur-3xl animate-pulse"
          style={{
            bottom: `${15 + mousePosition.y * 15}%`,
            left: `${5 + mousePosition.x * 10}%`,
          }}
        ></div>
      </div>

      {/* Hero Section */}
      <section className="relative ">
        <div className="container mx-auto px-6 py-24 lg:py-32 grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div
            className={`transform transition-all duration-1000 ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-10 opacity-0"
            }`}
          >
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 mb-6">
              <Sparkles className="w-4 h-4 text-yellow-400" />
              <span className="text-white/90 text-sm font-medium">
                Introducing the Future
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl font-black text-white mb-6 leading-tight">
              Build with
              <span className="block mt-2 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                AI-powered MyApp
              </span>
            </h1>

            <p className="text-lg md:text-xl text-gray-300 mb-10 leading-relaxed max-w-xl">
              Transform your ideas into reality with{" "}
              <span className="font-semibold text-transparent bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text">
                cutting-edge AI innovation
              </span>{" "}
              and human-centered design.
            </p>

            <div className="flex flex-col sm:flex-row gap-6">
              <a
                href="#features"
                className="group relative bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-2xl shadow-xl overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <span className="relative flex items-center gap-3">
                  Get Started
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </span>
              </a>

              <button className="group flex items-center gap-3 bg-white/10 backdrop-blur-md hover:bg-white/20 text-white px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-300 transform hover:scale-105 border border-white/20">
                <Play className="w-5 h-5 group-hover:scale-110 transition-transform" />
                Watch Demo
              </button>
            </div>
          </div>

          {/* Right image */}
          <div className="relative flex justify-center lg:justify-end">
            <img
              src="https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=1200&q=80"
              alt="AI Illustration"
              className="rounded-3xl shadow-2xl border border-white/10 max-h-[450px] object-cover"
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section
        id="features"
        className="py-24 bg-white text-slate-800 relative z-10"
      >
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black mb-4">
              Why Choose Us?
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Discover the powerful features that make us the perfect choice for
              startups and enterprises.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {[
              {
                icon: Zap,
                title: "Blazing Fast",
                description: "Optimized for speed with cutting-edge technology",
                img: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80",
              },
              {
                icon: Palette,
                title: "Beautiful Design",
                description: "Crafted UI/UX that feels natural and engaging",
                img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80",
              },
              {
                icon: Wrench,
                title: "Easy to Use",
                description: "Intuitive interface with zero learning curve",
                img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=800&q=80",
              },
              {
                icon: Smartphone,
                title: "Responsive",
                description: "Looks perfect on all devices",
                img: "https://images.unsplash.com/photo-1517430816045-df4b7de1cd0e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
              },
              {
                icon: Settings,
                title: "Customizable",
                description: "Tailor everything to match your brand",
                img: "https://images.unsplash.com/photo-1581090700227-4c4f50b3c28d?auto=format&fit=crop&w=800&q=80",
              },
              {
                icon: MessageCircle,
                title: "24/7 Support",
                description: "Round-the-clock expert assistance",
                img: "https://images.unsplash.com/photo-1581090700227-4c4f50b3c28d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
              },
            ].map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="group bg-white rounded-3xl overflow-hidden shadow-lg border hover:shadow-2xl transition-all duration-500"
                >
                  <img
                    src={feature.img}
                    alt={feature.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="p-8">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-3 rounded-xl bg-gradient-to-br from-blue-500 to-purple-500 text-white">
                        <Icon className="w-6 h-6" />
                      </div>
                      <h3 className="text-2xl font-bold">{feature.title}</h3>
                    </div>
                    <p className="text-slate-600 mb-4">{feature.description}</p>
                    <div className="flex items-center gap-2 text-blue-600 font-semibold group-hover:gap-3 transition-all">
                      Learn more
                      <ChevronRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-blue-600 to-purple-600 relative text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-black mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-lg md:text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
            Join thousands of satisfied users and experience the future today
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-3 bg-white text-blue-700 px-12 py-5 rounded-2xl font-bold text-xl transition-all duration-300 transform hover:scale-105 hover:shadow-2xl shadow-xl group"
          >
            Start Your Journey
            <Rocket className="w-6 h-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </a>
        </div>
      </section>
    </div>
  );
}

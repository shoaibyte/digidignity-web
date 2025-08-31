'use client'
import Link from "next/link"
import { Fingerprint, Zap, Clock, CheckCircle, Shield, Brain, Globe, Database, ArrowRight, Eye } from "lucide-react"
import { useState } from "react"

type Icon = React.ComponentType<React.SVGProps<SVGSVGElement>>

export default function Home() {
  const [selectedMetric, setSelectedMetric] = useState<number | null>(null)
  const metrics: { title: string; subtitle: string; icon: Icon; color: string }[] = [
    { title: '99.7%', subtitle: 'Biometric Accuracy', icon: Fingerprint, color: 'from-emerald-400 to-teal-500' },
    { title: '<30s', subtitle: 'Emergency Response', icon: Zap, color: 'from-orange-400 to-red-500' },
    { title: '82%', subtitle: 'Time Reduction', icon: Clock, color: 'from-blue-400 to-indigo-500' },
    { title: '96.3%', subtitle: 'Recovery Success', icon: CheckCircle, color: 'from-purple-400 to-pink-500' }
  ]
  const features: { icon: Icon; title: string; description: string; status: 'Active' | 'Processing' }[] = [
    { icon: Shield, title: 'Zero-Knowledge Proofs', description: 'Personal data never leaves private networks', status: 'Active' },
    { icon: Brain, title: 'AI-Powered Verification', description: 'Multi-modal biometric analysis', status: 'Processing' },
    { icon: Globe, title: 'Cross-Border Compatibility', description: 'Portable identity across borders', status: 'Active' },
    { icon: Database, title: 'Dual-Chain Architecture', description: 'Fabric (private) + Ethereum (public)', status: 'Active' },
  ]

  return (
      <div className="relative">
        {/* Floating glows */}
        <div className="fixed inset-0 pointer-events-none">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl animate-pulse"/>
          <div className="absolute top-1/2 -left-40 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse [animation-delay:1500ms]"/>
          <div className="absolute -bottom-40 right-1/3 w-64 h-64 bg-teal-500/10 rounded-full blur-3xl animate-pulse [animation-delay:3000ms]"/>
        </div>

        <main className="relative z-10 container container-narrow px-4 py-12">
          {/* Hero */}
          <section className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-blue-500/10 px-4 py-2 rounded-full border border-blue-500/20 mb-6">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"/>
              <span className="text-sm text-blue-300">System Online — 24/7 Availability</span>
            </div>

            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-teal-400 bg-clip-text text-transparent">
              Secure Identity
            </span>
              <br/>For Every Refugee
            </h1>

            <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-8">
              AI-integrated blockchain platform enabling secure, portable and privacy-preserving digital identities.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/register" className="group bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 px-8 py-4 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
              <span className="flex items-center gap-2">
                <span>Register Identity</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform"/>
              </span>
              </Link>
              <a href="#features" className="border border-white/20 hover:border-white/40 px-8 py-4 rounded-xl font-semibold transition-all duration-300 hover:bg-white/5">
                Learn More
              </a>
            </div>
          </section>

          {/* Metrics */}
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {metrics.map((m, i) => (
                <div key={i}
                     className="group relative overflow-hidden bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all duration-500 cursor-pointer"
                     onClick={() => setSelectedMetric(selectedMetric === i ? null : i)}
                >
                  <div className={`absolute inset-0 bg-gradient-to-r ${m.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-4">
                      <m.icon className={`w-8 h-8 bg-gradient-to-r ${m.color} bg-clip-text text-transparent`} />
                      <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${m.color} animate-pulse`} />
                    </div>
                    <div className="text-3xl font-bold mb-2 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">{m.title}</div>
                    <div className="text-sm text-gray-400">{m.subtitle}</div>
                    {selectedMetric === i && (
                        <div className="mt-4 pt-4 border-t border-white/10 text-xs text-gray-300 animate-in slide-in-from-top duration-300">
                          Real-time performance metrics updated every 30s
                        </div>
                    )}
                  </div>
                </div>
            ))}
          </section>

          {/* Features */}
          <section id="features" className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {features.map((f, i) => (
                <div key={i} className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:border-white/20 transition-all duration-500">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-xl grid place-items-center border border-blue-500/30">
                      <f.icon className="w-6 h-6 text-blue-400"/>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <h3 className="text-xl font-semibold">{f.title}</h3>
                        <span className={`px-2 py-1 text-xs rounded-full ${f.status === 'Active' ? 'bg-green-500/20 text-green-400 border border-green-500/30' : 'bg-orange-500/20 text-orange-400 border border-orange-500/30'}`}>
                      {f.status}
                    </span>
                      </div>
                      <p className="text-gray-300 leading-relaxed">{f.description}</p>
                    </div>
                  </div>
                </div>
            ))}
          </section>

          {/* CTA */}
          <section className="bg-gradient-to-r from-blue-600/10 to-purple-600/10 backdrop-blur-sm border border-blue-500/20 rounded-2xl p-8 text-center">
            <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Ready to Transform Identity Management?
            </h3>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              Join the movement toward self-sovereign identity and provide secure, portable digital credentials.
            </p>
            <Link href="/register" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 px-8 py-4 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg">
              Get Started Today
            </Link>
          </section>
        </main>

        <div className="fixed bottom-6 right-6 z-50">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer group">
            <Eye className="w-6 h-6 text-white group-hover:scale-110 transition-transform"/>
          </div>
        </div>
      </div>
  )
}

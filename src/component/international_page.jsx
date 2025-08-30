"use client"

import { Globe, Search, Map, TrendingUp, Handshake, ShieldCheck, Rocket, ChevronRight } from "lucide-react"

export default function international_page() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-5xl py-2 px-1 font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-cyan-600">
            International Sales & Business Development Support
          </h2>
          <p className="text-xl text-slate-700 mb-8 max-w-4xl mx-auto leading-relaxed">
            Global expansion is essential—but winning in new markets demands market knowledge, speed, strong
            connections, and flawless execution. We provide end-to-end support to help you outperform competitors,
            capture opportunities, and achieve sustainable global growth.
          </p>
        </div>
      </section>

      {/* Core Services */}
      <section className="py-1">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h3 className="text-4xl font-bold text-slate-900 mb-3">Our Core Services</h3>
            <p className="text-lg text-slate-600">Practical, outcome-focused international growth</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* 1. Market Intelligence & Opportunity Mapping */}
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
                <Search className="w-6 h-6 text-blue-600" />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-4">Market Intelligence & Opportunity Mapping</h4>
              <ul className="space-y-2 text-sm text-slate-700 mb-4">
                <li className="flex items-start">
                  <ChevronRight className="w-4 h-4 mr-2 text-blue-500 mt-0.5" />
                  Comprehensive research on demand, competitors, pricing, and consumer behavior
                </li>
                <li className="flex items-start">
                  <ChevronRight className="w-4 h-4 mr-2 text-blue-500 mt-0.5" />
                  Identify high-potential regions and target customer segments
                </li>
                <li className="flex items-start">
                  <ChevronRight className="w-4 h-4 mr-2 text-blue-500 mt-0.5" />
                  Benchmarking against leaders to spot gaps and opportunities
                </li>
              </ul>
              <p className="text-sm italic text-slate-500">(Result: Enter the right market at the right time.)</p>
            </div>

            {/* 2. Go-to-Market & Entry Strategy */}
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
                <Map className="w-6 h-6 text-blue-600" />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-4">Go-to-Market & Entry Strategy</h4>
              <ul className="space-y-2 text-sm text-slate-700 mb-4">
                <li className="flex items-start">
                  <ChevronRight className="w-4 h-4 mr-2 text-blue-500 mt-0.5" />
                  Tailored market entry roadmaps by product, industry, and budget
                </li>
                <li className="flex items-start">
                  <ChevronRight className="w-4 h-4 mr-2 text-blue-500 mt-0.5" />
                  Rapid feasibility studies to reduce time-to-decision
                </li>
                <li className="flex items-start">
                  <ChevronRight className="w-4 h-4 mr-2 text-blue-500 mt-0.5" />
                  Localized pricing, positioning, and distribution strategies
                </li>
              </ul>
              <p className="text-sm italic text-slate-500">(Result: Faster, smarter entry with minimized risk.)</p>
            </div>

            {/* 3. International Sales Acceleration */}
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
                <TrendingUp className="w-6 h-6 text-blue-600" />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-4">International Sales Acceleration</h4>
              <ul className="space-y-2 text-sm text-slate-700 mb-4">
                <li className="flex items-start">
                  <ChevronRight className="w-4 h-4 mr-2 text-blue-500 mt-0.5" />
                  Act as your extended global sales team
                </li>
                <li className="flex items-start">
                  <ChevronRight className="w-4 h-4 mr-2 text-blue-500 mt-0.5" />
                  Build qualified pipelines and close deals in target regions
                </li>
                <li className="flex items-start">
                  <ChevronRight className="w-4 h-4 mr-2 text-blue-500 mt-0.5" />
                  Multi-channel sales (direct, distributors, e-commerce, B2B platforms)
                </li>
              </ul>
              <p className="text-sm italic text-slate-500">
                (Result: Immediate revenue impact and long-term growth pipeline.)
              </p>
            </div>

            {/* 4. Partner & Distributor Network Development */}
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
                <Handshake className="w-6 h-6 text-blue-600" />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-4">Partner & Distributor Network Development</h4>
              <ul className="space-y-2 text-sm text-slate-700 mb-4">
                <li className="flex items-start">
                  <ChevronRight className="w-4 h-4 mr-2 text-blue-500 mt-0.5" />
                  Identify and qualify distributors, agents, and JV partners
                </li>
                <li className="flex items-start">
                  <ChevronRight className="w-4 h-4 mr-2 text-blue-500 mt-0.5" />
                  Manage relationships to maximize performance
                </li>
                <li className="flex items-start">
                  <ChevronRight className="w-4 h-4 mr-2 text-blue-500 mt-0.5" />
                  Access to trusted global networks across industries
                </li>
              </ul>
              <p className="text-sm italic text-slate-500">
                (Result: Reliable partnerships that drive sustainable sales.)
              </p>
            </div>

            {/* 5. Regulatory & Compliance Navigation */}
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
                <ShieldCheck className="w-6 h-6 text-blue-600" />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-4">Regulatory & Compliance Navigation</h4>
              <ul className="space-y-2 text-sm text-slate-700 mb-4">
                <li className="flex items-start">
                  <ChevronRight className="w-4 h-4 mr-2 text-blue-500 mt-0.5" />
                  Country-specific certifications, licensing, import/export rules
                </li>
                <li className="flex items-start">
                  <ChevronRight className="w-4 h-4 mr-2 text-blue-500 mt-0.5" />
                  Support with REACH, EPA, DGFT, and global frameworks
                </li>
                <li className="flex items-start">
                  <ChevronRight className="w-4 h-4 mr-2 text-blue-500 mt-0.5" />
                  Risk mitigation strategies for smoother operations
                </li>
              </ul>
              <p className="text-sm italic text-slate-500">(Result: No delays, no compliance roadblocks.)</p>
            </div>

            {/* 6. Business Development Strategy & Execution */}
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
                <Rocket className="w-6 h-6 text-blue-600" />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-4">Business Development Strategy & Execution</h4>
              <ul className="space-y-2 text-sm text-slate-700 mb-4">
                <li className="flex items-start">
                  <ChevronRight className="w-4 h-4 mr-2 text-blue-500 mt-0.5" />
                  Scale from single-market entry to multi-region dominance
                </li>
                <li className="flex items-start">
                  <ChevronRight className="w-4 h-4 mr-2 text-blue-500 mt-0.5" />
                  Competitive benchmarking and strategic positioning
                </li>
                <li className="flex items-start">
                  <ChevronRight className="w-4 h-4 mr-2 text-blue-500 mt-0.5" />
                  Continuous monitoring to adapt quickly to global shifts
                </li>
              </ul>
              <p className="text-sm italic text-slate-500">(Result: A growth engine that keeps you ahead.)</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us (Table) */}
      <section className="py-16 ">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-10">
            <h3 className="text-3xl font-bold text-slate-900 mb-3">Why Choose Us</h3>
            <p className="text-slate-600">What our edge means for your outcomes</p>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
            <table className="min-w-full text-left">
              <thead className="bg-slate-100">
                <tr>
                  <th className="px-6 py-4 text-slate-700 font-semibold">Our Edge</th>
                  <th className="px-6 py-4 text-slate-700 font-semibold">What It Means for You</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr className="align-top">
                  <td className="px-6 py-4 text-slate-900 font-medium">Speed & Agility</td>
                  <td className="px-6 py-4 text-slate-700">
                    Faster market entry and quicker results than traditional consultancies.
                  </td>
                </tr>
                <tr className="align-top">
                  <td className="px-6 py-4 text-slate-900 font-medium">Global Reach + Local Expertise</td>
                  <td className="px-6 py-4 text-slate-700">
                    In-market experts across multiple countries who understand local nuances.
                  </td>
                </tr>
                <tr className="align-top">
                  <td className="px-6 py-4 text-slate-900 font-medium">Performance-Driven Approach</td>
                  <td className="px-6 py-4 text-slate-700">
                    We focus on outcomes: sales growth, partner acquisition, and measurable ROI.
                  </td>
                </tr>
                <tr className="align-top">
                  <td className="px-6 py-4 text-slate-900 font-medium">Trusted Network</td>
                  <td className="px-6 py-4 text-slate-700">
                    Access to distributors, agents, and partners worldwide across industries.
                  </td>
                </tr>
                <tr className="align-top">
                  <td className="px-6 py-4 text-slate-900 font-medium">End-to-End Support</td>
                  <td className="px-6 py-4 text-slate-700">
                    From research and compliance to execution and scaling, we handle the journey.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Competitive Difference */}
      <section className="py-12 bg-slate-900 text-white">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h3 className="text-3xl font-bold mb-4">The Competitive Difference</h3>
          <div className="max-w-3xl mx-auto text-slate-300 space-y-3">
            <p>
              <span className="text-white font-semibold">Most firms provide advice.</span> We provide execution.
            </p>
            <p>
              <span className="text-white font-semibold">Most firms prepare reports.</span> We deliver results.
            </p>
            <p>With us, you don’t just enter international markets—you lead them.</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h3 className="text-3xl font-bold text-slate-900 mb-4">Take Your Business Global</h3>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed mb-8">
            Whether you’re a start-up exploring exports or an established company expanding into new regions, our
            services are designed to give you a competitive edge in global business.
          </p>
          <div className="inline-flex items-center gap-3 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
            <Globe className="w-5 h-5" />
            <span className="font-medium">Let’s build your international success story</span>
          </div>
        </div>
      </section>
    </div>
  )
}

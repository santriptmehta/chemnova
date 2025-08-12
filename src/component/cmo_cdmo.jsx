"use client";

import {ChevronRight, Globe, Users, Award, TrendingUp, Briefcase, Target} from "lucide-react";

export default function cmo_cdmo() {
  return (
    <div className="min-h-screen ">

      {/* Hero Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-5xl font-bold text-slate-900 mb-6 leading-tight">
            Collaborating to Deliver
            <br />
            <span className="text-gray-900 sm:text-5xl bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-cyan-600">World-Class Chemistry Solutions</span>
          </h2>
          <p className="text-xl text-slate-700 mb-8 max-w-4xl mx-auto leading-relaxed">
            At Creatus Lifesciences, we partner with global customers to design, identify, and advance preclinical
            candidates—from early discovery to full-scale development. Our FTE Chemistry Services deliver tailored
            synthetic chemistry solutions that drive speed, precision, and innovation.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <div className="bg-white px-6 py-3 rounded-full shadow-md">
              <span className="text-slate-700 font-medium">Pharmaceutical</span>
            </div>
            <div className="bg-white px-6 py-3 rounded-full shadow-md">
              <span className="text-slate-700 font-medium">Biotech</span>
            </div>
            <div className="bg-white px-6 py-3 rounded-full shadow-md">
              <span className="text-slate-700 font-medium">Life Sciences</span>
            </div>
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <section className="py-16 ">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold text-slate-900 mb-6">Powering Growth for CDMOs & CMOs</h3>
              <p className="text-lg text-slate-700 mb-6 leading-relaxed">
                In today's competitive pharmaceutical and specialty chemicals landscape, technical expertise alone is
                not enough. True success comes from the ability to position your capabilities strategically, market them
                effectively, and scale them globally.
              </p>
              <p className="text-lg text-slate-700 leading-relaxed">
                We specialize in helping Contract Development & Manufacturing Organizations (CDMOs) and Contract
                Manufacturing Organizations (CMOs) expand their market reach, build lasting partnerships, and convert
                opportunities into tangible revenue.
              </p>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-indigo-100 p-8 rounded-2xl">
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <TrendingUp className="w-6 h-6 text-blue-600" />
                  <span className="text-slate-800 font-medium">Market Expansion</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Users className="w-6 h-6 text-blue-600" />
                  <span className="text-slate-800 font-medium">Partnership Building</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Target className="w-6 h-6 text-blue-600" />
                  <span className="text-slate-800 font-medium">Revenue Conversion</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Expertise Banner */}
      <section className="py-12 bg-slate-900 text-white">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h3 className="text-3xl font-bold mb-4">We Speak Science. We Drive Business.</h3>
          <p className="text-xl text-slate-300 max-w-4xl mx-auto">
            Our strength lies in combining deep sector expertise with strategic business acumen. We understand the
            complexities of sterile manufacturing, HPAPI, biologics, and CRAMS operations.
          </p>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 ">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold text-slate-900 mb-4">Our Services</h3>
            <p className="text-xl text-slate-600">Comprehensive solutions for global growth</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Service 1 */}
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
                <Globe className="w-6 h-6 text-blue-600" />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-4">Strategic Positioning for Global Markets</h4>
              <p className="text-slate-600 mb-4">
                We craft compelling value propositions that resonate with your target audience, showcasing:
              </p>
              <ul className="space-y-2 text-sm text-slate-600">
                <li className="flex items-center">
                  <ChevronRight className="w-4 h-4 mr-2 text-blue-500" />
                  Regulatory excellence (USFDA, EU-GMP, WHO)
                </li>
                <li className="flex items-center">
                  <ChevronRight className="w-4 h-4 mr-2 text-blue-500" />
                  Advanced technical capabilities
                </li>
                <li className="flex items-center">
                  <ChevronRight className="w-4 h-4 mr-2 text-blue-500" />
                  Proven delivery track record
                </li>
                <li className="flex items-center">
                  <ChevronRight className="w-4 h-4 mr-2 text-blue-500" />
                  Culture of innovation
                </li>
              </ul>
            </div>

            {/* Service 2 */}
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-6">
                <Users className="w-6 h-6 text-green-600" />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-4">
                Global Business Development & Client Acquisition
              </h4>
              <p className="text-slate-600 mb-4">
                Our proprietary intelligence framework identifies high-value prospects across key markets:
              </p>
              <ul className="space-y-2 text-sm text-slate-600">
                <li className="flex items-center">
                  <ChevronRight className="w-4 h-4 mr-2 text-green-500" />
                  North America & Canada
                </li>
                <li className="flex items-center">
                  <ChevronRight className="w-4 h-4 mr-2 text-green-500" />
                  Europe & the UK
                </li>
                <li className="flex items-center">
                  <ChevronRight className="w-4 h-4 mr-2 text-green-500" />
                  Middle East & North Africa
                </li>
                <li className="flex items-center">
                  <ChevronRight className="w-4 h-4 mr-2 text-green-500" />
                  Asia Pacific & ASEAN
                </li>
              </ul>
            </div>

            {/* Service 3 */}
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-6">
                <Award className="w-6 h-6 text-purple-600" />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-4">High-Impact Sales Enablement</h4>
              <p className="text-slate-600 mb-4">
                We develop professional, results-driven assets that enhance client engagement:
              </p>
              <ul className="space-y-2 text-sm text-slate-600">
                <li className="flex items-center">
                  <ChevronRight className="w-4 h-4 mr-2 text-purple-500" />
                  Branded business presentations
                </li>
                <li className="flex items-center">
                  <ChevronRight className="w-4 h-4 mr-2 text-purple-500" />
                  Technical brochures & portfolios
                </li>
                <li className="flex items-center">
                  <ChevronRight className="w-4 h-4 mr-2 text-purple-500" />
                  Virtual facility tours
                </li>
                <li className="flex items-center">
                  <ChevronRight className="w-4 h-4 mr-2 text-purple-500" />
                  Client onboarding kits
                </li>
              </ul>
            </div>

            {/* Service 4 */}
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-6">
                <TrendingUp className="w-6 h-6 text-orange-600" />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-4">Event Strategy & Industry Showcases</h4>
              <p className="text-slate-600 mb-4">
                From CPhI to DCAT, we help you maximize ROI from industry events through:
              </p>
              <ul className="space-y-2 text-sm text-slate-600">
                <li className="flex items-center">
                  <ChevronRight className="w-4 h-4 mr-2 text-orange-500" />
                  Strategic pre-event marketing
                </li>
                <li className="flex items-center">
                  <ChevronRight className="w-4 h-4 mr-2 text-orange-500" />
                  Curated B2B meeting setups
                </li>
                <li className="flex items-center">
                  <ChevronRight className="w-4 h-4 mr-2 text-orange-500" />
                  Post-event follow-up plans
                </li>
              </ul>
            </div>

            {/* Service 5 */}
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow md:col-span-2 lg:col-span-1">
              <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-6">
                <Briefcase className="w-6 h-6 text-indigo-600" />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-4">Partnerships, Licensing & Alliance Structuring</h4>
              <p className="text-slate-600">
                We facilitate critical negotiations for IP-sensitive collaborations, licensing arrangements, and
                long-term strategic alliances with leading pharma, biotech, and specialty chemical organizations
                worldwide.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Growth Partner Section */}
      <section className="py-16 ">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-slate-900 mb-4">Your On-Demand Growth Partner</h3>
            <p className="text-lg text-slate-600 max-w-4xl mx-auto">
              Whether you're a mid-sized CDMO aiming to enter new markets, a specialty CMO navigating regulated
              environments, or a startup pursuing your first international contracts, Creatus Lifesciences acts as your
              dedicated growth engine—aligned with your vision and driven by performance.
            </p>
          </div>
        </div>
      </section>

      {/* Why Partner Section */}
      <section className="py-20 bg-gradient-to-r bg-slate-900 text-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold mb-4">Why Partner with Creatus Lifesciences?</h3>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8" />
              </div>
              <h4 className="text-lg font-semibold mb-2">15+ Years Experience</h4>
              <p className="text-blue-100">Combined CDMO/CMO business development expertise</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe className="w-8 h-8" />
              </div>
              <h4 className="text-lg font-semibold mb-2">Extensive Networks</h4>
              <p className="text-blue-100">Across leading pharmaceutical and biotech companies</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8" />
              </div>
              <h4 className="text-lg font-semibold mb-2">Scientific Team</h4>
              <p className="text-blue-100">Direct experience in plant operations, QA/QC, and regulatory affairs</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="w-8 h-8" />
              </div>
              <h4 className="text-lg font-semibold mb-2">Precision Storytelling</h4>
              <p className="text-blue-100">Mastery in technical marketing and communication</p>
            </div>

            <div className="text-center md:col-span-2 lg:col-span-2">
              <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8" />
              </div>
              <h4 className="text-lg font-semibold mb-2">Proven Track Record</h4>
              <p className="text-blue-100">Turning capabilities into long-term contracts</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

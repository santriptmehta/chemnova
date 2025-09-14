"use client"

import { useState, useEffect } from "react"
import {
  ArrowLeft,
  Clock,
  FileText,
  Globe,
  CheckCircle2,
  ChevronRight,
  Beaker,
  Sparkles,
  Package,
  Award,
  Info,
} from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import emailjs from "@emailjs/browser"

export default function ProductDescription({ product, onBack }) {
  // If no product is provided, use a default example product
  const productData = product || {
    id: "prod-1a2b3c4d-5e6f-7890-1234-567890abcdef",
    name: "Acme Polymer Modifier X100",
    other_names: ["PolyMod X100", "AcmeImpactEnhancer"],
    cas_no: "9003-07-0",
    ec_number: "618-356-6",
    molecular_formula: "(C3H6)n(C4H8)m",
    description:
      "A high-performance polyolefin elastomer designed to significantly enhance the impact strength and flexibility of various polymer compounds. It's a versatile additive for demanding applications.",
    characteristics: [
      "Excellent impact strength at low temperatures.",
      "Outstanding toughness and flexibility.",
      "Good filler acceptance.",
      "Low thermal sealing temperature.",
      "Contributes to weight reduction in final product.",
      "Compatible with polyolefin-based compounds.",
    ],
    typical_properties: [
      { name: "Appearance", value: "White granular solid", unit: null },
      { name: "Melting Point", value: 65, unit: "°C" },
      { name: "Density", value: 0.88, unit: "g/cm³", temperature: 23 },
      {
        name: "Melt Flow Index (MFI)",
        min_value: 8,
        max_value: 12,
        unit: "g/10 min",
        temperature: 190,
        load: "2.16 kg",
      },
      { name: "Mooney Viscosity", value: 15, unit: null, temperature: 121, sub_property: "ML1+4" },
      { name: "Tensile Strength at Break", value: 7.2, unit: "MPa", qualifier: "min" },
      { name: "Elongation at Break", value: 850, unit: "%", qualifier: "min" },
      { name: "Hardness", value: 75, unit: "Shore A" },
      { name: "Shelf Life", value: 3, unit: "years" },
    ],
    grade_specific_properties: [
      {
        grade: "Standard Grade",
        properties: [
          { name: "Volatile Content", value: 0.2, unit: "%", qualifier: "max" },
          { name: "Ash Content", value: 0.1, unit: "%", qualifier: "max" },
        ],
      },
      {
        grade: "Food Contact Grade",
        properties: [
          { name: "Volatile Content", value: 0.1, unit: "%", qualifier: "max" },
          { name: "Ash Content", value: 0.05, unit: "%", qualifier: "max" },
          { name: "FDA Compliance", value: "21 CFR 177.1520", unit: null },
        ],
      },
    ],
    packaging_options: ["25 kg bags", "1000 kg jumbo bags", "Bulk truckload"],
    applications: [
      {
        industry: "Automotive",
        uses: [
          "Interior and exterior components (e.g., bumpers, dashboards)",
          "Impact modifiers for automotive plastics.",
        ],
      },
      {
        industry: "Footwear",
        uses: ["Shoe soles (enhanced flexibility and durability)", "Foam components."],
      },
      {
        industry: "Adhesives",
        uses: ["Hot melt adhesives", "Pressure-sensitive adhesives (improved tack and flexibility)."],
      },
      {
        industry: "Molded Plastic Products",
        uses: ["General-purpose thermoplastic elastomers", "Toughness enhancer for engineering plastics."],
      },
      {
        industry: "Films & Sheets",
        uses: ["High-performance films (increased puncture resistance)", "Flexible packaging."],
      },
    ],
  }

  // Format property value with unit and qualifiers
  const formatPropertyValue = (property) => {
    let valueStr = ""

    if (property.min_value !== undefined && property.max_value !== undefined) {
      valueStr = `${property.min_value} - ${property.max_value}`
    } else if (property.value !== undefined) {
      valueStr = property.value.toString()
    }

    if (property.unit) {
      valueStr += ` ${property.unit}`
    }

    if (property.qualifier) {
      valueStr += ` (${property.qualifier})`
    }

    if (property.temperature) {
      valueStr += ` @ ${property.temperature}°C`
    }

    if (property.load) {
      valueStr += ` (${property.load})`
    }

    if (property.sub_property) {
      valueStr += ` ${property.sub_property}`
    }

    return valueStr
  }

  // Extract properties from the new JSON structure
  const extractProperties = () => {
    const properties = []

    // Add basic chemical information
    if (productData.molecular_formula) {
      properties.push({
        key: "Molecular Formula",
        value: productData.molecular_formula,
      })
    }

    if (productData.cas_no) {
      properties.push({
        key: "CAS Number",
        value: productData.cas_no,
      })
    }

    if (productData.ec_number) {
      properties.push({
        key: "EC Number",
        value: productData.ec_number,
      })
    }

    // Add typical properties
    if (productData.typical_properties && Array.isArray(productData.typical_properties)) {
      productData.typical_properties.forEach((prop) => {
        properties.push({
          key: prop.name,
          value: formatPropertyValue(prop),
        })
      })
    }

    return properties
  }

  // Extract applications from the new JSON structure
  const extractApplications = () => {
    if (productData.applications && Array.isArray(productData.applications)) {
      return productData.applications
    }
    return []
  }

  // Extract packaging information
  const extractPackaging = () => {
    if (productData.packaging_options && Array.isArray(productData.packaging_options)) {
      return productData.packaging_options
    }
    return []
  }

  // Extract characteristics
  const extractCharacteristics = () => {
    if (productData.characteristics && Array.isArray(productData.characteristics)) {
      return productData.characteristics
    }
    return []
  }

  // Extract grade-specific properties
  const extractGradeProperties = () => {
    if (productData.grade_specific_properties && Array.isArray(productData.grade_specific_properties)) {
      return productData.grade_specific_properties
    }
    return []
  }

  const [activeTab, setActiveTab] = useState("description")
  const [isQuoteFormOpen, setIsQuoteFormOpen] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone_no: "",
    company: "",
    quantity: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)
  const [showTooltip, setShowTooltip] = useState(null)
  const [properties, setProperties] = useState([])
  const [applications, setApplications] = useState([])
  const [packaging, setPackaging] = useState([])
  const [characteristics, setCharacteristics] = useState([])
  const [gradeProperties, setGradeProperties] = useState([])

  // Generate features based on product data
  const generateFeatures = () => {
    const features = []

    // Add CAS number as a feature if available
    if (productData.cas_no) {
      features.push(`CAS: ${productData.cas_no}`)
    }

    // Add EC number as a feature if available
    if (productData.ec_number) {
      features.push(`EC: ${productData.ec_number}`)
    }

    // Add molecular formula as a feature if available
    if (productData.molecular_formula) {
      features.push("Molecular Formula Available")
    }

    // Add packaging as a feature if available
    if (productData.packaging_options && productData.packaging_options.length > 0) {
      features.push("Multiple Packaging Options")
    }

    // Add grade-specific properties as a feature
    if (productData.grade_specific_properties && productData.grade_specific_properties.length > 0) {
      features.push("Multiple Grades Available")
    }

    // If we couldn't generate enough features, use some defaults
    if (features.length < 3) {
      features.push("High Quality Product")
      features.push("Multiple Applications")
      features.push("Industry Standard Specifications")
    }

    return features
  }

  const features = generateFeatures()

  const handleFormChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    emailjs
      .send(
        "service_gy3iygv",
        "template_z0l9ze5",
        {
          from_name: formData.name,
          from_email: formData.email,
          from_phone_no: formData.phone_no,
          product_name: productData.name,
          product_casno: productData.cas_no == "" ? "CAS NO not available" : productData.cas_no,
          company: formData.company,
          quantity: formData.quantity,
          message: formData.message,
        },
        "O1pwAOYqRAype4ua9",
      )
      .then((result) => {
        console.log("Email Sent", result.text)
        setIsSubmitting(false)
        setSubmitSuccess(true)

        setTimeout(() => {
          setIsQuoteFormOpen(false)
          setSubmitSuccess(false)
          setFormData({
            name: "",
            email: "",
            company: "",
            quantity: "",
            message: "",
          })
        }, 3000)
      })
      console.log({
        from_name: formData.name,
        from_email: formData.email,
        from_phone_no : formData.phone_no,
        product_name: productData.name,  // No need for .toString()
        product_casno: productData.cas_no || "CAS NO not available",
        company: formData.company,
        quantity: formData.quantity,
        message: formData.message,
      })
  }

  useEffect(() => {
    setProperties(extractProperties())
    setApplications(extractApplications())
    setPackaging(extractPackaging())
    setCharacteristics(extractCharacteristics())
    setGradeProperties(extractGradeProperties())
  }, [product])

  // Simulate loading state
  const [isLoading, setIsLoading] = useState(true)
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 800)
    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-indigo-600 flex items-center justify-center">
        <div className="flex flex-col items-center">
          <div className="w-16 h-16 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
          <p className="mt-4 text-white text-lg">Loading product information...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 to-indigo-800">
      <div className="container mx-auto px-4 py-6">
        {/* Back button */}
        <motion.button
          onClick={onBack}
          className="flex items-center text-white mb-4 hover:underline group"
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          <ArrowLeft className="h-4 w-4 mr-1 group-hover:-translate-x-1 transition-transform" />
          Back to Products
        </motion.button>

        {/* Product Title */}
        <motion.div
          className="mb-6"
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <h1 className="text-white text-2xl md:text-3xl font-bold mb-2">{productData.name}</h1>
          {productData.other_names && productData.other_names.length > 0 && (
            <p className="text-indigo-200 text-sm">Also known as: {productData.other_names.join(", ")}</p>
          )}
          {productData.cas_no && <p className="text-indigo-200 text-sm">CAS NO: {productData.cas_no}</p>}
        </motion.div>

        {/* Feature Pills */}
        <div className="flex flex-wrap gap-3 mb-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="bg-indigo-400/80 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-medium shadow-lg hover:shadow-indigo-500/30 transition-all cursor-default"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: 0.1 + index * 0.1 }}
              whileHover={{ y: -2, backgroundColor: "rgba(129, 140, 248, 0.9)" }}
            >
              {feature}
            </motion.div>
          ))}
        </div>

        {/* Main Content */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Left Column - Product Description */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="bg-white p-6 rounded-xl shadow-xl h-full border border-indigo-100">
              <div className="prose max-w-none">
                <p className="text-gray-700 leading-relaxed mb-6">{productData.description}</p>
              </div>

              {/* Characteristics */}
              {characteristics.length > 0 && (
                <div className="mb-6">
                  <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-indigo-600" />
                    Key Characteristics
                  </h3>
                  <ul className="space-y-2">
                    {characteristics.map((char, index) => (
                      <li key={index} className="flex items-start gap-2 text-gray-700">
                        <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm">{char}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Basic Info */}
              <div className="space-y-4">
                {productData.molecular_formula && (
                  <div className="flex items-center gap-4">
                    <div className="bg-indigo-600 text-white p-3 rounded-full shadow-md">
                      <Beaker className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800">Molecular Formula</h3>
                      <p className="text-gray-600">{productData.molecular_formula}</p>
                    </div>
                  </div>
                )}

                {applications.length > 0 && (
                  <div className="flex items-center gap-4">
                    <div className="bg-indigo-600 text-white p-3 rounded-full shadow-md">
                      <Globe className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800">Industries</h3>
                      <p className="text-gray-600">{applications.map((app) => app.industry).join(", ")}</p>
                    </div>
                  </div>
                )}

                {packaging.length > 0 && (
                  <div className="flex items-center gap-4">
                    <div className="bg-indigo-600 text-white p-3 rounded-full shadow-md">
                      <Package className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800">Packaging</h3>
                      <p className="text-gray-600">{packaging.join(", ")}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>

          {/* Right Column - Quote Box */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div className="bg-indigo-900 text-white p-6 rounded-xl shadow-xl">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold">Get a Quote</h2>
                <div className="bg-indigo-400 text-indigo-900 px-3 py-1 rounded-full text-sm font-medium flex items-center shadow-md">
                  <Clock className="h-4 w-4 mr-1" />
                  Fast Response
                </div>
              </div>

              <AnimatePresence mode="wait">
                {!isQuoteFormOpen ? (
                  <motion.div
                    key="quote-buttons"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-4"
                  >
                    <button
                      onClick={() => setIsQuoteFormOpen(true)}
                      className="w-full bg-indigo-400 hover:bg-indigo-500 text-white font-medium py-3 rounded-lg transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center gap-2 group"
                    >
                      Request a Quote
                      <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </button>

              
                  </motion.div>
                ) : (
                  <motion.form
                    key="quote-form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-4"
                  >
                    {submitSuccess ? (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-green-500/20 border border-green-500 rounded-lg p-4 flex items-start gap-3"
                      >
                        <CheckCircle2 className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
                        <p>
                          Thank you! Your quote request has been submitted successfully. We'll get back to you shortly.
                        </p>
                      </motion.div>
                    ) : (
                      <>
                        <div>
                          <label htmlFor="name" className="block text-sm font-medium mb-1">
                            Your Name
                          </label>
                          <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleFormChange}
                            required
                            className="w-full bg-indigo-800/50 border border-indigo-700 rounded-lg px-3 py-2 text-white placeholder-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                            placeholder="John Doe"
                          />
                        </div>
                        <div>
                          <label htmlFor="email" className="block text-sm font-medium mb-1">
                            Email Address
                          </label>
                          <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleFormChange}
                            required
                            className="w-full bg-indigo-800/50 border border-indigo-700 rounded-lg px-3 py-2 text-white placeholder-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                            placeholder="your@email.com"
                          />
                        </div>
                        <div>
                          <label htmlFor="phone_no" className="block text-sm font-medium mb-1">
                            Phone Number
                          </label>
                          <input
                            type="text"
                            id="phone_no"
                            name="phone_no"
                            value={formData.phone_no}
                            onChange={handleFormChange}
                            required
                            className="w-full bg-indigo-800/50 border border-indigo-700 rounded-lg px-3 py-2 text-white placeholder-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                            placeholder="+91-1234567890"
                          />
                        </div>
                        <div>
                          <label htmlFor="company" className="block text-sm font-medium mb-1">
                            Company
                          </label>
                          <input
                            type="text"
                            id="company"
                            name="company"
                            value={formData.company}
                            onChange={handleFormChange}
                            className="w-full bg-indigo-800/50 border border-indigo-700 rounded-lg px-3 py-2 text-white placeholder-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                            placeholder="Your Company"
                          />
                        </div>
                        <div>
                          <label htmlFor="quantity" className="block text-sm font-medium mb-1">
                            Estimated Quantity
                          </label>
                          <input
                            type="text"
                            id="quantity"
                            name="quantity"
                            value={formData.quantity}
                            onChange={handleFormChange}
                            className="w-full bg-indigo-800/50 border border-indigo-700 rounded-lg px-3 py-2 text-white placeholder-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                            placeholder="e.g., 500 kg"
                          />
                        </div>
                        <div>
                          <label htmlFor="message" className="block text-sm font-medium mb-1">
                            Additional Details
                          </label>
                          <textarea
                            id="message"
                            name="message"
                            value={formData.message}
                            onChange={handleFormChange}
                            rows={3}
                            className="w-full bg-indigo-800/50 border border-indigo-700 rounded-lg px-3 py-2 text-white placeholder-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-400 resize-none"
                            placeholder="Any specific requirements or questions..."
                          />
                        </div>
                        <div className="flex gap-3">
                          <button
                            type="submit"
                            disabled={isSubmitting}
                            className={`flex-1 bg-indigo-400 hover:bg-indigo-500 text-white font-medium py-2 rounded-lg transition-all duration-300 flex items-center justify-center ${
                              isSubmitting ? "opacity-70 cursor-not-allowed" : ""
                            }`}
                          >
                            {isSubmitting ? (
                              <>
                                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                                Processing...
                              </>
                            ) : (
                              "Submit Request"
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() => setIsQuoteFormOpen(false)}
                            className="px-4 py-2 bg-transparent hover:bg-indigo-800 border border-indigo-700 rounded-lg transition-colors"
                          >
                            Cancel
                          </button>
                        </div>
                      </>
                    )}
                  </motion.form>
                )}
              </AnimatePresence>

              {/* <div className="mt-8">
                <h3 className="font-semibold mb-4">Details add in quote!</h3>

                <div className="space-y-4">
                  {[
                    { icon: FileText, title: "Minimum Order Quantity" },
                    { icon: Clock, title: "Lead Time" },
                    { icon: Globe, title: "Regional Availability" },
                    { icon: FileText, title: "Incoterms" },
                  ].map((item, index) => (
                    <motion.div
                      key={index}
                      className="flex items-center gap-3 group relative"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                      onMouseEnter={() => setShowTooltip(index)}
                      onMouseLeave={() => setShowTooltip(null)}
                    >
                      <div className="bg-indigo-800 p-2 rounded-lg group-hover:bg-indigo-400 group-hover:text-indigo-900 transition-colors">
                        <item.icon className="h-5 w-5 text-indigo-400 group-hover:text-indigo-900" />
                      </div>
                      <div>
                        <h4 className="font-medium">{item.title}</h4>
                        <p className="text-indigo-300 text-sm">Included in Quote</p>
                      </div>

                      {showTooltip === index && (
                        <motion.div
                          initial={{ opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="absolute left-0 -top-12 bg-white text-indigo-900 text-xs p-2 rounded shadow-lg z-10 w-48"
                        >
                          This information will be provided in your personalized quote
                        </motion.div>
                      )}
                    </motion.div>
                  ))}
                </div>
              </div> */}
            </div>
          </motion.div>
        </div>

        {/* Product Details Tabs */}
        <motion.div
          className="mt-8 bg-white rounded-xl shadow-xl overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <div className="flex flex-wrap border-b">
            {[
              { id: "description", label: "Description" },
              { id: "properties", label: "Properties" },
              { id: "applications", label: "Applications" },
            //  { id: "grades", label: "Grades" },
            ].map((tab) => (
              <button
                key={tab.id}
                className={`px-6 py-4 font-medium transition-colors relative ${
                  activeTab === tab.id ? "text-indigo-700" : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                }`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
                {activeTab === tab.id && (
                  <motion.div className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600" layoutId="activeTab" />
                )}
              </button>
            ))}
          </div>

          <div className="p-6">
            <AnimatePresence mode="wait">
              {activeTab === "description" && (
                <motion.div
                  key="description"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  <div className="flex items-center gap-2 mb-4">
                    <div className="bg-indigo-100 p-2 rounded-full">
                      <FileText className="h-5 w-5 text-indigo-700" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-800">Product Description</h3>
                  </div>
                  <p className="text-gray-700 leading-relaxed">{productData.description}</p>

                  {characteristics.length > 0 && (
                    <div>
                      <h4 className="text-lg font-semibold text-gray-800 mb-4">Key Characteristics</h4>
                      <div className="grid md:grid-cols-2 gap-3">
                        {characteristics.map((char, index) => (
                          <div key={index} className="flex items-start gap-2">
                            <CheckCircle2 className="h-4 w-4 text-green-500 mt-1 flex-shrink-0" />
                            <span className="text-gray-700">{char}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {packaging.length > 0 && (
                    <div className="bg-indigo-50 border-l-4 border-indigo-500 p-4 rounded-r-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <Package className="h-5 w-5 text-indigo-600" />
                        <h4 className="font-semibold text-gray-800">Available Packaging</h4>
                      </div>
                      <p className="text-gray-700">{packaging.join(", ")}</p>
                    </div>
                  )}
                </motion.div>
              )}

              {activeTab === "properties" && (
                <motion.div
                  key="properties"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex items-center gap-2 mb-6">
                    <div className="bg-indigo-100 p-2 rounded-full">
                      <Beaker className="h-5 w-5 text-indigo-700" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-800">Physical & Chemical Properties</h3>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    {properties.map((prop, index) => (
                      <motion.div
                        key={index}
                        className="bg-gray-50 p-4 rounded-lg border border-gray-100 hover:border-indigo-200 hover:shadow-md transition-all group"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                        whileHover={{ y: -2 }}
                      >
                        <h4 className="text-indigo-700 font-medium mb-1 group-hover:text-indigo-800 transition-colors">
                          {prop.key}
                        </h4>
                        <p className="text-gray-700">{prop.value}</p>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}

              {activeTab === "applications" && (
                <motion.div
                  key="applications"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex items-center gap-2 mb-6">
                    <div className="bg-indigo-100 p-2 rounded-full">
                      <Globe className="h-5 w-5 text-indigo-700" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-800">Industry Applications</h3>
                  </div>

                  {applications.length > 0 ? (
                    <div className="space-y-6">
                      {applications.map((app, index) => (
                        <motion.div
                          key={index}
                          className="bg-gray-50 p-5 rounded-lg border border-gray-100 hover:border-indigo-200 hover:shadow-md transition-all"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3, delay: index * 0.1 }}
                        >
                          <div className="flex items-center gap-2 mb-3">
                            <Sparkles className="h-5 w-5 text-indigo-600" />
                            <h4 className="text-lg font-semibold text-indigo-700">{app.industry}</h4>
                          </div>
                          <ul className="space-y-2">
                            {app.uses.map((use, useIndex) => (
                              <li key={useIndex} className="flex items-start gap-2">
                                <ChevronRight className="h-4 w-4 text-gray-400 mt-0.5 flex-shrink-0" />
                                <span className="text-gray-700">{use}</span>
                              </li>
                            ))}
                          </ul>
                        </motion.div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-500">No application information available.</p>
                  )}
                </motion.div>
              )}

              {activeTab === "grades" && (
                <motion.div
                  key="grades"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex items-center gap-2 mb-6">
                    <div className="bg-indigo-100 p-2 rounded-full">
                      <Award className="h-5 w-5 text-indigo-700" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-800">Grade-Specific Properties</h3>
                  </div>

                  {gradeProperties.length > 0 ? (
                    <div className="space-y-6">
                      {gradeProperties.map((grade, index) => (
                        <motion.div
                          key={index}
                          className="bg-gray-50 p-5 rounded-lg border border-gray-100 hover:border-indigo-200 hover:shadow-md transition-all"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3, delay: index * 0.1 }}
                        >
                          <h4 className="text-lg font-semibold text-indigo-700 mb-4">{grade.grade}</h4>
                          <div className="grid md:grid-cols-2 gap-4">
                            {grade.properties.map((prop, propIndex) => (
                              <div key={propIndex} className="bg-white p-3 rounded border">
                                <h5 className="font-medium text-gray-800 mb-1">{prop.name}</h5>
                                <p className="text-gray-600">{formatPropertyValue(prop)}</p>
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <Info className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-500">No grade-specific information available for this product.</p>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

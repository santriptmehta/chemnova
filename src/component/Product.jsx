"use client"

import { useState, useEffect } from "react"
import { ChevronDown, ChevronUp, Search, ChevronLeft, ChevronRight, X } from "lucide-react"
import ProductCard from "./Product-CardView.jsx"
import ProductDescription from "./Product-Discription.jsx"
import { ProductProvider, useProductContext } from "./product-context"
import IndustrialData from "../new_json_structure/upt_Industrial_chemicals.json"
import FoodAndFeedData from "../new_json_structure/upt_food_feed_addatives.json"
import PharmIntermediates from "../new_json_structure/upt_pharma_intermediates.json"
import Beauty from "../new_json_structure/upt_cosmetics.json"
import OtherTradingChemical from "../new_json_structure/upt_other_trading_chemicals.json"
import ConstructionChemical from "../new_json_structure/upt_construction_chemical.json"
import AdhesiveMaterial from "../new_json_structure/upt_adhesive_material.json"
import benzoic_Acid_De from "../new_json_structure/upt_benzoic_acid_derivatives.json"
import Inorganic_Raw_Material from "../new_json_structure/upt_inorganic_raw_materials.json"
import AminesKetone from "../new_json_structure/upt_amines_ketone.json"
import EthyleMonolEther from "../new_json_structure/upt_ethyl_monol_ethers.json"
import Functional_monomer_2_3 from "../new_json_structure/upt_functional_monomers_2_3.json"
import Glycol_Ether_Capping from "../new_json_structure/upt_glycol_ether_capping.json"
import MethylAcrylicMonomers from "../new_json_structure/upt_methyl_acrylic_monomers.json"
import Monomers from "../new_json_structure/upt_monomers.json"
import OrganicRawMaterials from "../new_json_structure/upt_organic_raw_materials.json"
import PropanediolEther from "../new_json_structure/upt_propanediol_ethers.json"
import ResinsCuringAgent from "../new_json_structure/upt_resins_curing_agents.json"
import RubberPlasticMaterial from "../new_json_structure/upt_rubber_plastic_material.json"
import SpecialityMonomers from "../new_json_structure/upt_speciality_monomers.json"
import Vitamins from "../new_json_structure/upt_vitamins.json"
import tableData from "../new_json_structure/table_data.json"
import PlantExtract from "../new_json_structure/upt_plantExtract_essential_oil.json"

export default function ProductListing() {
  return (
    <ProductProvider>
      <ProductListingContent />
    </ProductProvider>
  )
}

function ProductListingContent() {
  const { showProductDetail, selectedProduct, goBackToListing } = useProductContext()

  const [expandedAccordions, setExpandedAccordions] = useState({
    industry: false,
  })

  const [products, setProducts] = useState([])
  const [allProducts, setAllProducts] = useState([])
  const [industries, setIndustries] = useState([])
  const [categories, setCategories] = useState([])
  const [subCategories, setSubCategories] = useState([])
  const [selectedIndustries, setSelectedIndustries] = useState([])
  const [selectedCategories, setSelectedCategories] = useState([])
  const [selectedSubCategories] = useState([])
  const [searchQuery, setSearchQuery] = useState("")
  const [pageTitle, setPageTitle] = useState("Our Products")

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1)
  const productsPerPage = 21

  // Table modal states
  const [isTableModalOpen, setIsTableModalOpen] = useState(false)
  const [selectedTable, setSelectedTable] = useState(null)

  const DATA_SOURCES = {
    "2 or 3 Functional Monomers": {
      data: Functional_monomer_2_3,
    },
    "Adhesive Material": {
      data: AdhesiveMaterial,
    },
    "Amines & Ketone": {
      data: AminesKetone,
    },
    "Beauty and Cosmetics": {
      data: Beauty,
    },
    "Benzoic Acid Derivatives": {
      data: benzoic_Acid_De,
    },
    "Construction Chemicals": {
      data: ConstructionChemical,
    },
    "Ethyl Monol Ethers": {
      data: EthyleMonolEther,
    },
    "Food and Feed Additives": {
      data: FoodAndFeedData,
    },
    "Glycol Ether Capping": {
      data: Glycol_Ether_Capping,
    },
    "Industrial Chemicals": {
      data: IndustrialData,
    },
    "Inorganic Raw Materials": {
      data: Inorganic_Raw_Material,
    },
    "Methyl & Acrylic Monomers": {
      data: MethylAcrylicMonomers,
    },
    "Monomer": {
      data: Monomers,
    },
    "Organic Raw Materials": {
      data: OrganicRawMaterials,
    },
    "Pharma Chemicals & Intermediates": {
      data: PharmIntermediates,
    },
    "Plant Extract & Essential Oil": {
      data: PlantExtract,
    },
    "Propanediol Ethers": {
      data: PropanediolEther,
    },
    "Resins & Curing Agents": {
      data: ResinsCuringAgent,
    },
    "Rubber & Plastic Material": {
      data: RubberPlasticMaterial,
    },
    "Speciality Monomers": {
      data: SpecialityMonomers,
    },
    "Vitamins": {
      data: Vitamins,
    },
    "Other Trading Chemicals": {
      data: OtherTradingChemical,
    },
  }

  useEffect(() => {
    // Reset states when component mounts
    setCurrentPage(1)
    loadAllProducts()
  }, [])

  const loadAllProducts = () => {
    let combinedProducts = []
    const allIndustries = []
    const allCategories = []
    const allSubCategories = []

    // Process each data source
    Object.keys(DATA_SOURCES).forEach((industryName) => {
      const { data } = DATA_SOURCES[industryName]

      if (data && Array.isArray(data)) {
        try {
          const industryProducts = data.map((product) => {
            return {
              ...product,
              industry: industryName,
            }
          })

          combinedProducts = [...combinedProducts, ...industryProducts]
          if (!allIndustries.includes(industryName)) {
            allIndustries.push(industryName)
          }

          data.forEach((product) => {
            if (product.categories && Array.isArray(product.categories)) {
              product.categories.forEach((category) => {
                if (!allCategories.includes(category)) {
                  allCategories.push(category)
                }
              })
            }

            if (product.sub_categories && Array.isArray(product.sub_categories)) {
              product.sub_categories.forEach((subCategory) => {
                if (!allSubCategories.includes(subCategory)) {
                  allSubCategories.push(subCategory)
                }
              })
            }
          })
        } catch (error) {
          console.error(`Error processing data for ${industryName}:`, error)
        }
      }
    })

    setAllProducts(combinedProducts)
    setProducts(combinedProducts)
    setIndustries(allIndustries)
    setCategories(allCategories)
    setSubCategories(allSubCategories)
  }

  const toggleAccordion = (accordion) => {
    setExpandedAccordions({
      ...expandedAccordions,
      [accordion]: !expandedAccordions[accordion],
    })
  }

  const handleIndustryChange = (industry) => {
    let updatedIndustries

    if (selectedIndustries.includes(industry)) {
      updatedIndustries = selectedIndustries.filter((item) => item !== industry)
    } else {
      updatedIndustries = [...selectedIndustries, industry]
    }

    setSelectedIndustries(updatedIndustries)
    setCurrentPage(1)
  }

  const handleSelectAllIndustries = (isSelected) => {
    if (isSelected) {
      setSelectedIndustries(industries)
    } else {
      setSelectedIndustries([])
    }
    setCurrentPage(1)
  }

  const filteredProducts = allProducts.filter((product) => {
    const matchesIndustry =
      selectedIndustries.length === 0 || (product.industry && selectedIndustries.includes(product.industry))

    const matchesCategory =
      selectedCategories.length === 0 ||
      (product.categories && product.categories.some((cat) => selectedCategories.includes(cat)))

    const matchesSubCategory =
      selectedSubCategories.length === 0 ||
      (product.sub_categories && product.sub_categories.some((subCat) => selectedSubCategories.includes(subCat)))

    const matchesSearch =
            searchQuery === "" ||
            (product.name && product.name.toLowerCase().includes(searchQuery.toLowerCase())) ||
            (product.cas_no && product.cas_no.toLowerCase().includes(searchQuery.toLowerCase())) || // ← FIXED
            (product.description && product.description.toLowerCase().includes(searchQuery.toLowerCase()))


    return matchesIndustry && matchesCategory && matchesSubCategory && matchesSearch
  })

  //products for pagination
  const indexOfLastProduct = currentPage * productsPerPage
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage
  const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct)
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage)

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  // Table modal functions
  const openTableModal = () => setIsTableModalOpen(true)
  const closeTableModal = () => {
    setIsTableModalOpen(false)
    setSelectedTable(null)
  }
  const selectTable = (table) => {
    setSelectedTable(table)
  }
  const goBackToHeadings = () => {
    setSelectedTable(null)
  }

  const renderTableData = (table) => {
    if (table.id === "technical_table") {
      return (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse border border-gray-300">
            <thead>
              <tr className="bg-gray-100">
                {table.columnHeaders.map((header, index) => (
                  <th key={index} className="border border-gray-300 px-4 py-2 text-left font-semibold">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {table.items.map((item, index) => (
                <tr key={item.id} className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                  <td className="border border-gray-300 px-4 py-2">{item.parameterName}</td>
                  <td className="border border-gray-300 px-4 py-2">{item.parameterValue}</td>
                  <td className="border border-gray-300 px-4 py-2">
                    <div className="flex flex-wrap gap-1">
                      {item.productModels.map((model, modelIndex) => (
                        <span key={modelIndex} className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">
                          {model}
                        </span>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )
    } else {
      // Standard 2-column table for other sections
      return (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse border border-gray-300">
            <thead>
              <tr className="bg-gray-100">
                {table.columnHeaders.map((header, index) => (
                  <th key={index} className="border border-gray-300 px-4 py-2 text-left font-semibold">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {table.items.map((item, index) => (
                <tr key={item.id} className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                  <td className="border border-gray-300 px-4 py-2 font-medium">{item.categoryName}</td>
                  <td className="border border-gray-300 px-4 py-2">
                    <div className="flex flex-wrap gap-1">
                      {item.productModels.map((model, modelIndex) => (
                        <span key={modelIndex} className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">
                          {model}
                        </span>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )
    }
  }

  const pageNumbers = []
  for (let i = 1; i <= totalPages; i++) {
    pageNumbers.push(i)
  }
  if (showProductDetail && selectedProduct) {
    return <ProductDescription product={selectedProduct} onBack={goBackToListing} />
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      <h1 className="text-5xl font-bold text-center mb-6  bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-cyan-600">{pageTitle}</h1>

      {/* Product Categories Title Bar */}
      <div className="p-4 rounded-lg  mb-6">
        <div className="flex flex-wrap justify-center gap-2 md:gap-4">
          {industries.map((industry) => (
            <div
              key={industry}
              className={`px-4 py-2 rounded-full text-sm font-medium cursor-pointer transition-all ${
                selectedIndustries.includes(industry)
                  ? "bg-blue-900 text-white"
                  : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-200"
              }`}
              onClick={() => handleIndustryChange(industry)}
            >
              {industry}
            </div>
          ))}
        </div>

        {selectedIndustries.length > 0 && (
          <div className="mt-3 text-center text-sm text-gray-600">
            <p>Showing products from: {selectedIndustries.join(", ")}</p>
          </div>
        )}
      </div>

      {/* Search Bar with View Tables Button */}
      <div className="relative mb-8 max-w-3xl mx-auto">
        <div className="flex gap-3 items-center">
          <div className="relative flex-1">
            <input
              type="text"
              placeholder="Enter CAS Number, Product name"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-gray-400"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value)
                setCurrentPage(1) // Reset to first page when searching
              }}
            />
            <button className="absolute right-3 top-1/2 transform -translate-y-1/2">
              <Search className="h-5 w-5 text-gray-500" />
            </button>
          </div>
          <button
            onClick={openTableModal}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg shadow-lg transition duration-200 whitespace-nowrap"
          >
            View Tables
          </button>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-6">
        {/* Left Sidebar - Filters */}
        <div className="w-full md:w-64 shrink-0">
          <h2 className="text-xl font-bold mb-4">Filters</h2>

          {/* Industry Accordion */}
          <div className="mb-4 border-b pb-2">
            <button
              className="flex justify-between items-center w-full text-left font-semibold py-2"
              onClick={() => toggleAccordion("industry")}
            >
              <span>Industry</span>
              {expandedAccordions.industry ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
            </button>

            {expandedAccordions.industry && (
              <div className="py-2 space-y-2">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    className="rounded"
                    checked={selectedIndustries.length === industries.length}
                    onChange={(e) => handleSelectAllIndustries(e.target.checked)}
                  />
                  <span>Select All</span>
                </label>

                {industries.map((industry) => (
                  <label key={industry} className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      className="rounded"
                      checked={selectedIndustries.includes(industry)}
                      onChange={() => handleIndustryChange(industry)}
                    />
                    <span>{industry}</span>
                  </label>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Side - Product Cards */}
        <div className="flex-1">
          {/* Product count and pagination info */}
          {filteredProducts.length > 0 && (
            <div className="mb-4 flex justify-between items-center">
              <p className="text-gray-600">
                Showing {indexOfFirstProduct + 1}-{Math.min(indexOfLastProduct, filteredProducts.length)} of{" "}
                {filteredProducts.length} products
              </p>
            </div>
          )}

          {/* Product Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {currentProducts.length > 0 ? (
              currentProducts.map((product, index) => <ProductCard key={product.id || index} product={product} />)
            ) : (
              <div className="col-span-full text-center py-10">
                <p className="text-lg text-gray-500">No products found matching your criteria.</p>
              </div>
            )}
          </div>

          {/* Pagination */}
          {filteredProducts.length > 0 && totalPages > 1 && (
            <div className="mt-8 flex justify-center">
              <nav className="flex items-center gap-1 flex-wrap justify-center">
                <button
                  onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                  className={`p-2 rounded-md ${currentPage === 1 ? "text-gray-400 cursor-not-allowed" : "text-blue-900 hover:bg-blue-100"}`}
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>

                {(() => {
                  const delta = 10
                  const range = []
                  const rangeWithDots = []

                  range.push(1)
                  const start = Math.max(2, currentPage - delta)
                  const end = Math.min(totalPages - 1, currentPage + delta)

                  if (start > 2) {
                    rangeWithDots.push(1)
                    rangeWithDots.push("...")
                  } else {
                    rangeWithDots.push(1)
                  }
                  for (let i = start; i <= end; i++) {
                    if (i != 1 && i != totalPages) {
                      rangeWithDots.push(i)
                    }
                  }

                  if (end < totalPages - 1) {
                    rangeWithDots.push("...")
                    rangeWithDots.push(totalPages)
                  } else if (totalPages > 1) {
                    rangeWithDots.push(totalPages)
                  }

                  const uniquePages = [...new Set(rangeWithDots)]
                  return uniquePages.map((pageNum, index) => {
                    if (pageNum === "...") {
                      return (
                        <span key={`dots-${index}`} className="px-3 py-1 text-gray-500">
                          ...
                        </span>
                      )
                    }
                    return (
                      <button
                        key={pageNum}
                        onClick={() => handlePageChange(pageNum)}
                        className={`px-3 py-1 rounded-md min-w-[40px] ${
                          currentPage === pageNum ? "bg-blue-900 text-white" : "text-blue-900 hover:bg-blue-100"
                        }`}
                      >
                        {pageNum}
                      </button>
                    )
                  })
                })()}

                <button
                  onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
                  disabled={currentPage === totalPages}
                  className={`p-2 rounded-md ${currentPage === totalPages ? "text-gray-400 cursor-not-allowed" : "text-blue-900 hover:bg-blue-100"}`}
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </nav>
            </div>
          )}
        </div>
      </div>
      {/* Table Modal */}
      {isTableModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-6xl max-h-[90vh] overflow-hidden">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-2xl font-bold text-gray-800">
                {selectedTable ? selectedTable.sectionTitle : "Select a Table"}
              </h2>
              <button onClick={closeTableModal} className="text-gray-500 hover:text-gray-700 transition duration-200">
                <X size={24} />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
              {!selectedTable ? (
                /* Table Headings */
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {tableData.dataSections.map((table) => (
                    <button
                      key={table.id}
                      onClick={() => selectTable(table)}
                      className="p-6 border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition duration-200 text-left"
                    >
                      <h3 className="text-xl font-semibold text-gray-800 mb-2">{table.sectionTitle}</h3>
                      <p className="text-gray-600">{table.items.length} items • Click to view details</p>
                    </button>
                  ))}
                </div>
              ) : (
                /* Selected Table Data */
                <div>
                  <div className="mb-4">
                    <button
                      onClick={goBackToHeadings}
                      className="text-blue-600 hover:text-blue-800 font-medium transition duration-200"
                    >
                      ← Back to Tables
                    </button>
                  </div>
                  {renderTableData(selectedTable)}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

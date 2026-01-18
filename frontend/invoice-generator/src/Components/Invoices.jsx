import { useState, useRef, useEffect } from 'react'

function Invoices() {
  const [isEditingTitle, setIsEditingTitle] = useState(false)
  const [showTotalInPDF, setShowTotalInPDF] = useState(true)
  const [showTotalInWords, setShowTotalInWords] = useState(true)
  const [roundingOption, setRoundingOption] = useState('')
  const [summariseTotalQuantity, setSummariseTotalQuantity] = useState(false)
  const [showDiscounts, setShowDiscounts] = useState(false)
  const [showAdditionalCharges, setShowAdditionalCharges] = useState(false)
  const [showNotes, setShowNotes] = useState(false)
  const [showTerms, setShowTerms] = useState(false)
  const [showSignature, setShowSignature] = useState(false)
  const [showAttachments, setShowAttachments] = useState(false)
  const [showAdditionalInfo, setShowAdditionalInfo] = useState(false)
  const [showContactDetails, setShowContactDetails] = useState(false)
  const [showDueDate, setShowDueDate] = useState(false)
  const [showCustomFieldModal, setShowCustomFieldModal] = useState(false)
  const [customFieldTarget, setCustomFieldTarget] = useState('invoice')
  const [billedByCountryOpen, setBilledByCountryOpen] = useState(false)
  const [billedToCountryOpen, setBilledToCountryOpen] = useState(false)
  const [billedByCountry, setBilledByCountry] = useState('')
  const [billedToCountry, setBilledToCountry] = useState('')
  const [showBilledByEmail, setShowBilledByEmail] = useState(false)
  const [showBilledToEmail, setShowBilledToEmail] = useState(false)
  const billedByDropdownRef = useRef(null)
  const billedToDropdownRef = useRef(null)

  const countries = [
    { value: 'AF', label: 'Afghanistan' },
    { value: 'AE', label: 'United Arab Emirates' },
    { value: 'AU', label: 'Australia' },
    { value: 'AT', label: 'Austria' },
    { value: 'BD', label: 'Bangladesh' },
    { value: 'BE', label: 'Belgium' },
    { value: 'BR', label: 'Brazil' },
    { value: 'CA', label: 'Canada' },
    { value: 'CN', label: 'China' },
    { value: 'FR', label: 'France' },
    { value: 'DE', label: 'Germany' },
    { value: 'IN', label: 'India' },
    { value: 'ID', label: 'Indonesia' },
    { value: 'IE', label: 'Ireland' },
    { value: 'IT', label: 'Italy' },
    { value: 'JP', label: 'Japan' },
    { value: 'MY', label: 'Malaysia' },
    { value: 'MX', label: 'Mexico' },
    { value: 'NL', label: 'Netherlands' },
    { value: 'NZ', label: 'New Zealand' },
    { value: 'SA', label: 'Saudi Arabia' },
    { value: 'SG', label: 'Singapore' },
    { value: 'ZA', label: 'South Africa' },
    { value: 'KR', label: 'South Korea' },
    { value: 'ES', label: 'Spain' },
    { value: 'SE', label: 'Sweden' },
    { value: 'CH', label: 'Switzerland' },
    { value: 'GB', label: 'United Kingdom' },
    { value: 'US', label: 'United States' }
  ]

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (billedByDropdownRef.current && !billedByDropdownRef.current.contains(event.target)) {
        setBilledByCountryOpen(false)
      }
      if (billedToDropdownRef.current && !billedToDropdownRef.current.contains(event.target)) {
        setBilledToCountryOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  const [customFieldForm, setCustomFieldForm] = useState({
    label: '',
    value: '',
    isDefault: false
  })
  const [invoiceData, setInvoiceData] = useState({
    invoiceNo: 'A00001',
    invoiceDate: new Date().toISOString().split('T')[0], // Today's date in YYYY-MM-DD format
    dueDate: '',
    invoiceTitle: 'Invoice',
    currency: 'Indian Rupee (INR, ₹)',
    billedByEmail: '',
    billedToEmail: '',
    notes: '',
    termsAndConditions: '',
    additionalInfo: '',
    contactDetails: '',
    signature: null,
    signatureLabel: '',
    customFields: [],
    billedByCustomFields: [],
    billedToCustomFields: [],
    items: [{
      itemName: '',
      hsnSac: '',
      gstRate: '18',
      quantity: '1',
      rate: '1',
      amount: '1.00',
      cgst: '0.09',
      sgst: '0.09',
      total: '1.18'
    }]
  })

  const handleInputChange = (field, value) => {
    setInvoiceData(prev => ({ ...prev, [field]: value }))
  }

  const handleItemChange = (index, field, value) => {
    const newItems = [...invoiceData.items]
    newItems[index] = { ...newItems[index], [field]: value }
    setInvoiceData(prev => ({ ...prev, items: newItems }))
  }

  const addNewLine = () => {
    setInvoiceData(prev => ({
      ...prev,
      items: [...prev.items, {
        itemName: '',
        hsnSac: '',
        gstRate: '18',
        quantity: '1',
        rate: '1',
        amount: '1.00',
        cgst: '0.09',
        sgst: '0.09',
        total: '1.18'
      }]
    }))
  }

  const removeItem = (index) => {
    setInvoiceData(prev => ({
      ...prev,
      items: prev.items.filter((_, i) => i !== index)
    }))
  }

  const handleSignatureUpload = (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setInvoiceData(prev => ({
          ...prev,
          signature: reader.result
        }))
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSignaturePad = () => {
    // This would open a signature pad component
    // For now, we'll just show an alert or you can implement a signature pad library
    alert('Signature Pad functionality - You can integrate a signature pad library like react-signature-canvas')
  }

  const handleAddSignatureLabel = () => {
    const label = prompt('Enter signature label:')
    if (label) {
      setInvoiceData(prev => ({
        ...prev,
        signatureLabel: label
      }))
    }
  }

  const resolveFieldKey = (target) => {
    if (target === 'billedBy') return 'billedByCustomFields'
    if (target === 'billedTo') return 'billedToCustomFields'
    return 'customFields'
  }

  const handleSaveCustomField = () => {
    if (!customFieldForm.label.trim()) {
      alert('Label is required')
      return
    }

    const key = resolveFieldKey(customFieldTarget)

    setInvoiceData(prev => ({
      ...prev,
      [key]: [...prev[key], {
        id: Date.now(), // unique ID
        label: customFieldForm.label,
        value: customFieldForm.value,
        isDefault: customFieldForm.isDefault
      }]
    }))

    setCustomFieldForm({
      label: '',
      value: '',
      isDefault: false
    })
    setShowCustomFieldModal(false)
  }

  const handleUpdateCustomField = (target, id, value) => {
    const key = resolveFieldKey(target)
    setInvoiceData(prev => ({
      ...prev,
      [key]: prev[key].map(field =>
        field.id === id ? { ...field, value } : field
      )
    }))
  }

  const handleDeleteCustomField = (target, id) => {
    const key = resolveFieldKey(target)
    setInvoiceData(prev => ({
      ...prev,
      [key]: prev[key].filter(field => field.id !== id)
    }))
  }

  // Calculate totals from items
  const calculateTotals = () => {
    const totals = invoiceData.items.reduce((acc, item) => {
      const amount = parseFloat(item.amount) || 0
      const cgst = parseFloat(item.cgst) || 0
      const sgst = parseFloat(item.sgst) || 0
      return {
        amount: acc.amount + amount,
        cgst: acc.cgst + cgst,
        sgst: acc.sgst + sgst,
        total: acc.total + amount + cgst + sgst
      }
    }, { amount: 0, cgst: 0, sgst: 0, total: 0 })
    return totals
  }

  // Convert number to words
  const numberToWords = (num) => {
    const ones = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine']
    const teens = ['Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen']
    const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety']
    
    const convertHundreds = (n) => {
      if (n === 0) return ''
      if (n < 10) return ones[n]
      if (n < 20) return teens[n - 10]
      if (n < 100) {
        const ten = Math.floor(n / 10)
        const one = n % 10
        return tens[ten] + (one > 0 ? ' ' + ones[one] : '')
      }
      const hundred = Math.floor(n / 100)
      const remainder = n % 100
      return ones[hundred] + ' Hundred' + (remainder > 0 ? ' ' + convertHundreds(remainder) : '')
    }

    const numStr = num.toFixed(2)
    const parts = numStr.split('.')
    let rupees = parseInt(parts[0])
    const paise = parseInt(parts[1])
    const originalRupees = rupees

    let result = ''
    if (rupees === 0 && paise === 0) return 'Zero Rupee Only'
    
    if (rupees > 0) {
      if (rupees >= 10000000) {
        const crores = Math.floor(rupees / 10000000)
        result += convertHundreds(crores) + ' Crore '
        rupees %= 10000000
      }
      if (rupees >= 100000) {
        const lakhs = Math.floor(rupees / 100000)
        result += convertHundreds(lakhs) + ' Lakh '
        rupees %= 100000
      }
      if (rupees >= 1000) {
        const thousands = Math.floor(rupees / 1000)
        result += convertHundreds(thousands) + ' Thousand '
        rupees %= 1000
      }
      if (rupees > 0) {
        result += convertHundreds(rupees)
      }
      result += originalRupees === 1 ? ' Rupee' : ' Rupees'
    }
    
    if (paise > 0) {
      if (result) result += ' And '
      result += convertHundreds(paise)
      result += paise === 1 ? ' Paise' : ' Paise'
    }
    
    return result + ' Only'
  }

  return (
    <main className="flex-1 overflow-y-auto bg-gray-50">
        {/* Header Navigation */}
        <div className="bg-[#0066A1] text-white px-6 py-4 mx-5">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-white text-[#0066A1] flex items-center justify-center font-bold">1</div>
              <span className="font-semibold">Add Invoice Details</span>
            </div>
            <div className="flex items-center gap-2 text-gray-300">
              <div className="w-8 h-8 rounded-full bg-gray-500 flex items-center justify-center font-bold">2</div>
              <span>Design & Share (optional)</span>
            </div>
          </div>
        </div>

        <div className="p-6">
          {/* Single Page Invoice Form */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            {/* Invoice Title */}
            <div className="flex items-center justify-center gap-2 mb-6">
              {isEditingTitle ? (
                <input
                  type="text"
                  value={invoiceData.invoiceTitle}
                  onChange={(e) => handleInputChange('invoiceTitle', e.target.value)}
                  onBlur={() => setIsEditingTitle(false)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      setIsEditingTitle(false)
                    }
                  }}
                  className="text-2xl font-bold text-gray-800 text-center border-b-2 border-[#0066A1] focus:outline-none focus:ring-0"
                  autoFocus
                />
              ) : (
                <>
                  <h2 
                    className="text-2xl font-bold text-gray-800 cursor-pointer hover:text-[#0066A1] transition-colors"
                    onClick={() => setIsEditingTitle(true)}
                  >
                    {invoiceData.invoiceTitle}
                  </h2>
                  <svg 
                    className="w-5 h-5 text-gray-500 cursor-pointer hover:text-[#0066A1] transition-colors" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                    onClick={() => setIsEditingTitle(true)}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                  </svg>
                </>
              )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
              {/* Left Column - Invoice Details */}
              <div className="lg:col-span-2 space-y-4">
                {/* Invoice Details */}
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Invoice No-</label>
                      <input
                        type="text"
                        value={invoiceData.invoiceNo}
                        onChange={(e) => handleInputChange('invoiceNo', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0066A1]"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Invoice Date</label>
                      <div className="relative">
                        <input
                          type="date"
                          value={invoiceData.invoiceDate}
                          onChange={(e) => handleInputChange('invoiceDate', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0066A1]"
                        />
                      </div>
                    </div>
                  </div>
                  {showDueDate && (
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Due Date</label>
                        <div className="relative">
                          <input
                            type="date"
                            value={invoiceData.dueDate}
                            onChange={(e) => handleInputChange('dueDate', e.target.value)}
                            placeholder="Enter due date"
                            className="w-full px-3 py-2 pr-20 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0066A1]"
                          />
                          <div className="absolute right-3 top-1/2 transform -translate-y-1/2 flex items-center gap-2">
                            <button
                              onClick={() => {
                                setShowDueDate(false)
                                handleInputChange('dueDate', '')
                              }}
                              className="text-gray-400 hover:text-gray-600 cursor-pointer"
                              type="button"
                            >
                              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                              </svg>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Custom Fields Display (Invoice level) */}
                  {invoiceData.customFields.length > 0 && (
                    <div className="space-y-4">
                      {invoiceData.customFields.map((field) => (
                        <div key={field.id} className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              {field.label}
                              {field.isDefault && <span className="text-xs text-gray-500 ml-1">(Default)</span>}
                            </label>
                            <div className="relative">
                              <input
                                type="text"
                                value={field.value}
                                onChange={(e) => handleUpdateCustomField('invoice', field.id, e.target.value)}
                                placeholder={`Enter ${field.label.toLowerCase()}`}
                                className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0066A1]"
                              />
                              <button
                                onClick={() => handleDeleteCustomField('invoice', field.id)}
                                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                title="Delete field"
                                type="button"
                              >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {!showDueDate && (
                    <div className="flex items-center gap-2 text-[#0066A1] cursor-pointer" onClick={() => setShowDueDate(true)}>
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="text-sm font-medium">Add due date</span>
                    </div>
                  )}
                  <div 
                    onClick={() => {
                      setCustomFieldTarget('invoice')
                      setShowCustomFieldModal(true)
                    }}
                    className="text-[#0066A1] cursor-pointer text-sm font-medium"
                  >
                    + Add Custom Fields
                  </div>
                </div>

                {/* Billed By / Billed To */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                  {/* Billed By */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-800">Billed By Your Details</h3>
                    <div className="relative" ref={billedByDropdownRef}>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Country</label>
                      <div className="relative">
                        <button
                          type="button"
                          onClick={() => {
                            setBilledByCountryOpen(!billedByCountryOpen)
                            setBilledToCountryOpen(false)
                          }}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0066A1] bg-white text-left flex items-center justify-between"
                        >
                          <span className={billedByCountry ? 'text-gray-800' : 'text-gray-500'}>
                            {billedByCountry ? countries.find(c => c.value === billedByCountry)?.label : 'Select Country'}
                          </span>
                          <svg 
                            className={`w-5 h-5 text-gray-400 transition-transform ${billedByCountryOpen ? 'rotate-180' : ''}`}
                            fill="none" 
                            stroke="currentColor" 
                            viewBox="0 0 24 24"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </button>
                        {billedByCountryOpen && (
                          <div className="absolute z-50 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg">
                            <div className="max-h-48 overflow-y-auto">
                              {countries.map((country) => (
                                <button
                                  key={country.value}
                                  type="button"
                                  onClick={() => {
                                    setBilledByCountry(country.value)
                                    setBilledByCountryOpen(false)
                                  }}
                                  className={`w-full px-4 py-2 text-left hover:bg-[#0066A1]/10 transition-colors ${
                                    billedByCountry === country.value ? 'bg-[#0066A1]/20' : ''
                                  }`}
                                >
                                  {country.label}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Your Business Name <span className="text-red-500">*</span></label>
                      <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0066A1]" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Your GSTIN (optional)</label>
                      <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0066A1]" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Address (optional)</label>
                      <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0066A1]" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">City (optional)</label>
                        <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0066A1]" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Postal Code / ZIP Code</label>
                        <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0066A1]" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">State (optional)</label>
                      <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0066A1]">
                        <option>Select State</option>
                      </select>
                    </div>
                    {showBilledByEmail ? (
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                        <input
                          type="email"
                          value={invoiceData.billedByEmail}
                          onChange={(e) => handleInputChange('billedByEmail', e.target.value)}
                          placeholder="name@email.com"
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0066A1]"
                        />
                      </div>
                    ) : (
                      <div
                        className="flex items-center gap-2 text-[#0066A1] cursor-pointer text-sm font-medium"
                        onClick={() => setShowBilledByEmail(true)}
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span>Add Email</span>
                      </div>
                    )}
                    <div 
                    onClick={() => setShowCustomFieldModal(true)}
                    className="text-[#0066A1] cursor-pointer text-sm font-medium"
                  >
                    + Add Custom Fields
                  </div>
                    <div className="flex items-center gap-2">
                      <input type="checkbox" id="shipping" className="w-4 h-4 text-[#0066A1] rounded focus:ring-[#0066A1]" />
                      <label htmlFor="shipping" className="text-sm font-medium text-gray-700">Add Shipping Details</label>
                    </div>
                  </div>

                  {/* Billed To */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-800">Billed To Client's Details</h3>
                    <div className="relative" ref={billedToDropdownRef}>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Country</label>
                      <div className="relative">
                        <button
                          type="button"
                          onClick={() => {
                            setBilledToCountryOpen(!billedToCountryOpen)
                            setBilledByCountryOpen(false)
                          }}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0066A1] bg-white text-left flex items-center justify-between"
                        >
                          <span className={billedToCountry ? 'text-gray-800' : 'text-gray-500'}>
                            {billedToCountry ? countries.find(c => c.value === billedToCountry)?.label : 'Select Country'}
                          </span>
                          <svg 
                            className={`w-5 h-5 text-gray-400 transition-transform ${billedToCountryOpen ? 'rotate-180' : ''}`}
                            fill="none" 
                            stroke="currentColor" 
                            viewBox="0 0 24 24"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </button>
                        {billedToCountryOpen && (
                          <div className="absolute z-50 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg">
                            <div className="max-h-48 overflow-y-auto">
                              {countries.map((country) => (
                                <button
                                  key={country.value}
                                  type="button"
                                  onClick={() => {
                                    setBilledToCountry(country.value)
                                    setBilledToCountryOpen(false)
                                  }}
                                  className={`w-full px-4 py-2 text-left hover:bg-[#0066A1]/10 transition-colors ${
                                    billedToCountry === country.value ? 'bg-[#0066A1]/20' : ''
                                  }`}
                                >
                                  {country.label}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Client's Business Name <span className="text-red-500">*</span></label>
                      <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0066A1]" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Client's GSTIN (optional)</label>
                      <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0066A1]" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Address (optional)</label>
                      <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0066A1]" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">City (optional)</label>
                        <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0066A1]" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Postal Code / ZIP Code</label>
                        <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0066A1]" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">State (optional)</label>
                      <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0066A1]">
                        <option>Select State</option>
                      </select>
                    </div>
                    {showBilledToEmail ? (
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                        <input
                          type="email"
                          value={invoiceData.billedToEmail}
                          onChange={(e) => handleInputChange('billedToEmail', e.target.value)}
                          placeholder="name@email.com"
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0066A1]"
                        />
                      </div>
                    ) : (
                      <div
                        className="flex items-center gap-2 text-[#0066A1] cursor-pointer text-sm font-medium"
                        onClick={() => setShowBilledToEmail(true)}
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span>Add Email</span>
                      </div>
                    )}
                    <div 
                    onClick={() => setShowCustomFieldModal(true)}
                    className="text-[#0066A1] cursor-pointer text-sm font-medium"
                  >
                    + Add Custom Fields
                  </div>
                  </div>
                </div>
              </div>

              {/* Right Column - Business Logo */}
              <div>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  <svg className="w-16 h-16 mx-auto text-gray-400 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <p className="text-sm font-medium text-gray-700 mb-1">Add Business Logo</p>
                  <p className="text-xs text-gray-500">Resolution up to 1080x1080px</p>
                  <p className="text-xs text-gray-500">PNG or JPEG file.</p>
                </div>
              </div>
            </div>

            {/* Item Details Section */}
            <div className="border-t border-gray-200 pt-8 mt-8">
              <div className="flex items-center justify-between mb-4">
                <button className="bg-[#0066A1] text-white px-4 py-2 rounded-md text-sm font-medium">% Edit GST</button>
                <div className="flex items-center gap-4">
                  <label className="text-sm font-medium text-gray-700">Currency</label>
                  <select 
                    value={invoiceData.currency}
                    onChange={(e) => handleInputChange('currency', e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0066A1]"
                  >
                    <option>Indian Rupee (INR, ₹)</option>
                  </select>
                </div>
                <button className="bg-[#0066A1] text-white px-4 py-2 rounded-md text-sm font-medium">Edit Columns/Formulas</button>
              </div>

              {/* Items Table */}
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-[#0066A1] text-white">
                      <th className="px-4 py-3 text-left text-sm font-medium">Item</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">HSN/SAC</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">GST Rate</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Quantity</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Rate</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Amount</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">CGST</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">SGST</th>
                      <th className="px-4 py-3 text-left text-sm font-medium">Total</th>
                      <th className="px-4 py-3 text-left text-sm font-medium"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {invoiceData.items.map((item, index) => (
                      <tr key={index} className="border-b border-gray-200">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-gray-500">{index + 1}.</span>
                            <input
                              type="text"
                              value={item.itemName}
                              onChange={(e) => handleItemChange(index, 'itemName', e.target.value)}
                              placeholder="Item Name"
                              className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#0066A1]"
                            />
                          </div>
                          <div className="flex gap-2 mt-2">
                            <span className="text-[#0066A1] text-xs cursor-pointer flex items-center gap-1">
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                              Add Description
                            </span>
                            <span className="text-[#0066A1] text-xs cursor-pointer flex items-center gap-1">
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                              Add Image
                            </span>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <input
                            type="text"
                            value={item.hsnSac}
                            onChange={(e) => handleItemChange(index, 'hsnSac', e.target.value)}
                            placeholder="X #"
                            className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#0066A1]"
                          />
                        </td>
                        <td className="px-4 py-3">
                          <input
                            type="text"
                            value={item.gstRate}
                            onChange={(e) => handleItemChange(index, 'gstRate', e.target.value)}
                            placeholder="Q 18 %1"
                            className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#0066A1]"
                          />
                        </td>
                        <td className="px-4 py-3">
                          <input
                            type="text"
                            value={item.quantity}
                            onChange={(e) => handleItemChange(index, 'quantity', e.target.value)}
                            className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#0066A1]"
                          />
                        </td>
                        <td className="px-4 py-3">
                          <input
                            type="text"
                            value={item.rate}
                            onChange={(e) => handleItemChange(index, 'rate', e.target.value)}
                            className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#0066A1]"
                          />
                        </td>
                        <td className="px-4 py-3">
                          <input
                            type="text"
                            value={item.amount}
                            onChange={(e) => handleItemChange(index, 'amount', e.target.value)}
                            className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#0066A1]"
                          />
                        </td>
                        <td className="px-4 py-3">
                          <input
                            type="text"
                            value={item.cgst}
                            onChange={(e) => handleItemChange(index, 'cgst', e.target.value)}
                            className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#0066A1]"
                          />
                        </td>
                        <td className="px-4 py-3">
                          <input
                            type="text"
                            value={item.sgst}
                            onChange={(e) => handleItemChange(index, 'sgst', e.target.value)}
                            className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#0066A1]"
                          />
                        </td>
                        <td className="px-4 py-3">
                          <input
                            type="text"
                            value={item.total}
                            onChange={(e) => handleItemChange(index, 'total', e.target.value)}
                            className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#0066A1]"
                          />
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => removeItem(index)}
                              className="text-red-500 hover:text-red-700"
                            >
                              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                              </svg>
                            </button>
                            <button className="text-gray-500 hover:text-gray-700">
                              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                              </svg>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="flex justify-center mt-6">
                <button
                  onClick={addNewLine}
                  className="bg-[#0066A1] text-white px-6 py-2 rounded-md font-medium hover:bg-[#005a8f] transition-colors"
                >
                  Add New Line
                </button>
              </div>
            </div>

            {/* Totals and Additional Options Section */}
            <div className="border-t border-gray-200 pt-8 mt-8">
            {/* Show Total in PDF Toggle */}
            <div className="flex items-center justify-end gap-2 mb-6">
              <span className="text-sm font-medium text-gray-700">Show Total in PDF</span>
              <button
                onClick={() => setShowTotalInPDF(!showTotalInPDF)}
                className={`relative w-12 h-6 rounded-full transition-colors ${showTotalInPDF ? 'bg-[#0066A1]' : 'bg-gray-300'}`}
              >
                <div className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${showTotalInPDF ? 'translate-x-6' : ''}`}></div>
              </button>
              <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            </div>

            {/* Totals Breakdown */}
            {showTotalInPDF && (
              <div className="space-y-4 mb-6">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-gray-700">Amount</span>
                  <span className="text-sm font-medium text-gray-800">₹{calculateTotals().amount.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-gray-700">SGST</span>
                  <span className="text-sm font-medium text-gray-800">₹{calculateTotals().sgst.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-gray-700">CGST</span>
                  <span className="text-sm font-medium text-gray-800">₹{calculateTotals().cgst.toFixed(2)}</span>
                </div>
              </div>
            )}

            {/* Discounts and Additional Charges */}
            <div className="space-y-3 mb-6">
              <div className="border border-gray-200 rounded-md">
                <button
                  onClick={() => setShowDiscounts(!showDiscounts)}
                  className="w-full flex items-center justify-between px-4 py-2 text-left hover:bg-gray-50"
                >
                  <div className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-[#0066A1]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-sm font-medium text-gray-700">Add Discounts</span>
                  </div>
                  <svg className={`w-4 h-4 text-gray-500 transition-transform ${showDiscounts ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {showDiscounts && (
                  <div className="px-4 py-3 border-t border-gray-200">
                    <input
                      type="text"
                      placeholder="Enter discount amount or percentage"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0066A1]"
                    />
                  </div>
                )}
              </div>

              <div className="border border-gray-200 rounded-md">
                <button
                  onClick={() => setShowAdditionalCharges(!showAdditionalCharges)}
                  className="w-full flex items-center justify-between px-4 py-2 text-left hover:bg-gray-50"
                >
                  <div className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-[#0066A1]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    <span className="text-sm font-medium text-gray-700">Add Additional Charges</span>
                  </div>
                  <svg className={`w-4 h-4 text-gray-500 transition-transform ${showAdditionalCharges ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {showAdditionalCharges && (
                  <div className="px-4 py-3 border-t border-gray-200">
                    <input
                      type="text"
                      placeholder="Enter additional charge amount"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0066A1]"
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Rounding Options */}
            <div className="flex items-center gap-6 mb-6">
              <div className="flex items-center gap-2">
                <input
                  type="radio"
                  id="roundUp"
                  name="rounding"
                  checked={roundingOption === 'up'}
                  onChange={() => setRoundingOption('up')}
                  className="w-4 h-4 text-[#0066A1] focus:ring-[#0066A1]"
                />
                <label htmlFor="roundUp" className="text-sm font-medium text-gray-700 flex items-center gap-2">
                  <svg className="w-4 h-4 text-[#0066A1]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                  Round Up
                </label>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="radio"
                  id="roundDown"
                  name="rounding"
                  checked={roundingOption === 'down'}
                  onChange={() => setRoundingOption('down')}
                  className="w-4 h-4 text-[#0066A1] focus:ring-[#0066A1]"
                />
                <label htmlFor="roundDown" className="text-sm font-medium text-gray-700 flex items-center gap-2">
                  <svg className="w-4 h-4 text-[#0066A1]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                  Round Down
                </label>
              </div>
            </div>

            {/* Summarise Total Quantity */}
            <div className="flex items-center gap-2 mb-6">
              <input
                type="checkbox"
                id="summariseQuantity"
                checked={summariseTotalQuantity}
                onChange={(e) => setSummariseTotalQuantity(e.target.checked)}
                className="w-4 h-4 text-[#0066A1] rounded focus:ring-[#0066A1]"
              />
              <label htmlFor="summariseQuantity" className="text-sm font-medium text-gray-700">
                Summarise Total Quantity
              </label>
            </div>

            {/* Total Display */}
            <div className="border-t border-gray-200 pt-4 mb-6">
              <div className="flex justify-between items-center">
                <span className="text-lg font-semibold text-gray-800">Total (INR)</span>
                <span className="text-lg font-bold text-gray-900">₹{calculateTotals().total.toFixed(2)}</span>
              </div>
            </div>

            {/* Add Custom Fields */}
            <div className="mb-6">
              <button 
                onClick={() => setShowCustomFieldModal(true)}
                className="text-[#0066A1] text-sm font-medium flex items-center gap-2 hover:text-[#005a8f]"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                + Add Custom Fields
              </button>
            </div>

            {/* Show Total In Words */}
            <div className="border-t border-gray-200 pt-6 mb-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium text-gray-700">Show Total In Words</span>
                <button
                  onClick={() => setShowTotalInWords(!showTotalInWords)}
                  className={`relative w-12 h-6 rounded-full transition-colors ${showTotalInWords ? 'bg-[#0066A1]' : 'bg-gray-300'}`}
                >
                  <div className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${showTotalInWords ? 'translate-x-6' : ''}`}></div>
                </button>
                <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </div>
              {showTotalInWords && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Total (in words)</label>
                  <div className="text-sm text-gray-800 font-medium">
                    {numberToWords(calculateTotals().total)}
                  </div>
                </div>
              )}
            </div>

            {/* Additional Options */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 pt-6 border-t border-gray-200">
              <button 
                onClick={() => setShowSignature(!showSignature)}
                className="flex flex-col items-center gap-2 p-4 border border-dashed border-gray-300 rounded-md hover:border-[#0066A1] hover:bg-[#0066A1]/10 transition-colors"
              >
                <svg className="w-5 h-5 text-[#0066A1]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                </svg>
                <span className="text-xs font-medium text-gray-700">Add Signature</span>
              </button>
              <button className="flex flex-col items-center gap-2 p-4 border border-dashed border-gray-300 rounded-md hover:border-[#0066A1] hover:bg-[#0066A1]/10 transition-colors">
                <svg className="w-5 h-5 text-[#0066A1]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
                </svg>
                <span className="text-xs font-medium text-gray-700">Add Attachments</span>
              </button>
              <button 
                onClick={() => setShowTerms(!showTerms)}
                className="flex flex-col items-center gap-2 p-4 border border-dashed border-gray-300 rounded-md hover:border-[#0066A1] hover:bg-[#0066A1]/10 transition-colors"
              >
                <svg className="w-5 h-5 text-[#0066A1]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                <span className="text-xs font-medium text-gray-700">Add Terms & Conditions</span>
              </button>
              <button 
                onClick={() => setShowNotes(!showNotes)}
                className="flex flex-col items-center gap-2 p-4 border border-dashed border-gray-300 rounded-md hover:border-[#0066A1] hover:bg-[#0066A1]/10 transition-colors"
              >
                <svg className="w-5 h-5 text-[#0066A1]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <span className="text-xs font-medium text-gray-700">Add Notes</span>
              </button>
              <button 
                onClick={() => setShowAdditionalInfo(!showAdditionalInfo)}
                className="flex flex-col items-center gap-2 p-4 border border-dashed border-gray-300 rounded-md hover:border-[#0066A1] hover:bg-[#0066A1]/10 transition-colors"
              >
                <svg className="w-5 h-5 text-[#0066A1]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <span className="text-xs font-medium text-gray-700">Add Additional Info</span>
              </button>
              <button 
                onClick={() => setShowContactDetails(!showContactDetails)}
                className="flex flex-col items-center gap-2 p-4 border border-dashed border-gray-300 rounded-md hover:border-[#0066A1] hover:bg-[#0066A1]/10 transition-colors"
              >
                <svg className="w-5 h-5 text-[#0066A1]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span className="text-xs font-medium text-gray-700">Add Contact Details</span>
              </button>
            </div>

            {/* Notes Section */}
            {showNotes && (
              <div className="mt-6 p-4 border border-gray-200 rounded-md bg-gray-50">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-semibold text-gray-800">Notes / Statement</h3>
                  <button
                    onClick={() => setShowNotes(false)}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                <textarea
                  value={invoiceData.notes}
                  onChange={(e) => handleInputChange('notes', e.target.value)}
                  placeholder="Enter your notes or statement here..."
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0066A1] resize-none"
                />
              </div>
            )}

            {/* Terms & Conditions Section */}
            {showTerms && (
              <div className="mt-6 p-4 border border-gray-200 rounded-md bg-gray-50">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-semibold text-gray-800">Terms & Conditions</h3>
                  <button
                    onClick={() => setShowTerms(false)}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                <textarea
                  value={invoiceData.termsAndConditions}
                  onChange={(e) => handleInputChange('termsAndConditions', e.target.value)}
                  placeholder="Enter terms and conditions here..."
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0066A1] resize-none"
                />
              </div>
            )}

            {/* Additional Info Section */}
            {showAdditionalInfo && (
              <div className="mt-6 p-4 border border-gray-200 rounded-md bg-gray-50">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-semibold text-gray-800">Additional Information</h3>
                  <button
                    onClick={() => setShowAdditionalInfo(false)}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                <textarea
                  value={invoiceData.additionalInfo}
                  onChange={(e) => handleInputChange('additionalInfo', e.target.value)}
                  placeholder="Enter additional information here..."
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0066A1] resize-none"
                />
              </div>
            )}

            {/* Contact Details Section */}
            {showContactDetails && (
              <div className="mt-6 p-4 border border-gray-200 rounded-md bg-gray-50">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-semibold text-gray-800">Contact Details</h3>
                  <button
                    onClick={() => setShowContactDetails(false)}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                <textarea
                  value={invoiceData.contactDetails}
                  onChange={(e) => handleInputChange('contactDetails', e.target.value)}
                  placeholder="Enter contact details here..."
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0066A1] resize-none"
                />
              </div>
            )}

            {/* Signature Section */}
            {showSignature && (
              <div className="mt-6 p-4 border border-gray-200 rounded-md bg-gray-50">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-semibold text-gray-800">Signature</h3>
                  <button
                    onClick={() => setShowSignature(false)}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                {/* Upload Area */}
                <div className="mb-4">
                  <label className="block">
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-[#0066A1] transition-colors cursor-pointer">
                      <div className="flex flex-col items-center gap-2">
                        <svg className="w-12 h-12 text-[#0066A1]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                        </svg>
                        <span className="text-sm font-medium text-[#0066A1]">Upload</span>
                      </div>
                    </div>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleSignatureUpload}
                      className="hidden"
                    />
                  </label>
                </div>

                {/* Action Buttons */}
                <div className="space-y-3">
                  <label className="block">
                    <button className="w-full flex items-center justify-center gap-3 p-3 border-2 border-dashed border-gray-300 rounded-md hover:border-[#0066A1] hover:bg-[#0066A1]/10 transition-colors cursor-pointer">
                      <svg className="w-5 h-5 text-[#0066A1]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                      </svg>
                      <span className="text-sm font-medium text-gray-700">Upload Signature</span>
                    </button>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleSignatureUpload}
                      className="hidden"
                    />
                  </label>

                  <button 
                    onClick={handleSignaturePad}
                    className="w-full flex items-center justify-center gap-3 p-3 border-2 border-dashed border-gray-300 rounded-md hover:border-[#0066A1] hover:bg-[#0066A1]/10 transition-colors"
                  >
                    <svg className="w-5 h-5 text-[#0066A1]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                    </svg>
                    <span className="text-sm font-medium text-gray-700">Use Signature Pad</span>
                  </button>

                  <button 
                    onClick={handleAddSignatureLabel}
                    className="w-full flex items-center justify-center gap-3 p-3 border-2 border-dashed border-gray-300 rounded-md hover:border-[#0066A1] hover:bg-[#0066A1]/10 transition-colors"
                  >
                    <svg className="w-5 h-5 text-[#0066A1]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    <span className="text-sm font-medium text-gray-700">Add signature label</span>
                  </button>
                </div>

                {/* Display uploaded signature if exists */}
                {invoiceData.signature && (
                  <div className="mt-4">
                    <p className="text-sm font-medium text-gray-700 mb-2">Uploaded Signature:</p>
                    <img src={invoiceData.signature} alt="Signature" className="max-w-xs border border-gray-300 rounded" />
                  </div>
                )}

                {/* Display signature label if exists */}
                {invoiceData.signatureLabel && (
                  <div className="mt-4">
                    <p className="text-sm font-medium text-gray-700">Signature Label: <span className="font-normal">{invoiceData.signatureLabel}</span></p>
                  </div>
                )}
              </div>
            )}
          </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end gap-4 mt-6">
            <button className="px-6 py-2 bg-[#0066A1] text-white rounded-md hover:bg-[#005a8f]">
              Save Invoice
            </button>
          </div>
        </div>

        {/* Custom Field Modal */}
        {showCustomFieldModal && (
          <div className="fixed inset-0 bg-black/20 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg shadow-2xl w-full max-w-md mx-4">
              {/* Modal Header */}
              <div className="flex items-center justify-between p-6 border-b border-gray-200">
                <h2 className="text-xl font-semibold text-gray-800">Add Custom Field</h2>
                <button
                  onClick={() => {
                    setShowCustomFieldModal(false)
                    setCustomFieldForm({ label: '', value: '', isDefault: false })
                  }}
                  className="text-gray-500 hover:text-gray-700 transition-colors"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Modal Content */}
              <div className="p-6 space-y-4">
                {/* Label Field */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Label <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={customFieldForm.label}
                    onChange={(e) => setCustomFieldForm(prev => ({ ...prev, label: e.target.value }))}
                    placeholder="Enter field label"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0066A1]"
                  />
                </div>

                {/* Value Field */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Value
                  </label>
                  <input
                    type="text"
                    value={customFieldForm.value}
                    onChange={(e) => setCustomFieldForm(prev => ({ ...prev, value: e.target.value }))}
                    placeholder="Enter field value"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0066A1]"
                  />
                </div>

                {/* Checkbox */}
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="setAsDefault"
                    checked={customFieldForm.isDefault}
                    onChange={(e) => setCustomFieldForm(prev => ({ ...prev, isDefault: e.target.checked }))}
                    className="w-4 h-4 text-[#0066A1] rounded focus:ring-[#0066A1]"
                  />
                  <label htmlFor="setAsDefault" className="text-sm font-medium text-gray-700">
                    Set as default value
                  </label>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="flex justify-end gap-3 p-6 border-t border-gray-200">
                <button
                  onClick={() => {
                    setShowCustomFieldModal(false)
                    setCustomFieldForm({ label: '', value: '', isDefault: false })
                  }}
                  className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveCustomField}
                  className="px-4 py-2 bg-[#0066A1] text-white rounded-md hover:bg-[#005a8f] transition-colors"
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    )
}

export default Invoices


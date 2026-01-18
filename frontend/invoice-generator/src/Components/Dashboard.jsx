function Dashboard({ userName }) {
  return (
    <main className="flex-1 overflow-y-auto bg-gray-50 p-6">
      {/* Greeting */}
      <div className="mb-6">
        <h1 className="text-3xl font-semibold text-gray-800">Hi {userName.split(' ')[0]}!</h1>
        <p className="text-gray-600 mt-1">Welcome back to your dashboard</p>
      </div>

      {/* Quick Action Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
        <button className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow border border-gray-100 flex flex-col items-center justify-center text-center">
          <div className="text-3xl font-bold text-blue-600 mb-2 flex justify-center">
            <svg className="w-10 h-10 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <h3 className="font-medium text-gray-800 border-b-2 border-blue-600 pb-1">Add Invoice</h3>
        </button>

        <button className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow border border-gray-100 flex flex-col items-center justify-center text-center">
          <div className="text-3xl font-bold text-red-600 mb-2 flex justify-center">
            <svg className="w-10 h-10 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="font-medium text-gray-800 border-b-2 border-red-600 pb-1">Add Expense</h3>
        </button>

        <button className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow border border-gray-100 flex flex-col items-center justify-center text-center">
          <div className="text-3xl font-bold text-green-600 mb-2 flex justify-center">
            <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
            </svg>
          </div>
          <h3 className="font-medium text-gray-800 border-b-2 border-green-600 pb-1">Add Customer</h3>
        </button>

        <button className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow border border-gray-100 flex flex-col items-center justify-center text-center">
          <div className="text-3xl font-bold text-purple-600 mb-2 flex justify-center">
            <svg className="w-10 h-10 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
          </div>
          <h3 className="font-medium text-gray-800 border-b-2 border-purple-600 pb-1">Add Item</h3>
        </button>

        <button className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow border border-gray-100 flex flex-col items-center justify-center text-center">
          <div className="text-3xl font-bold text-blue-600 mb-2">00:00:00</div>
          <h3 className="font-medium text-gray-800 border-b-2 border-blue-600 pb-1">Start Timer</h3>
        </button>
      </div>

      {/* Total Receivables Progress Bar */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6 mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-800">Total Receivables</h2>
          <span className="text-2xl font-bold text-gray-800">$7,591.66</span>
        </div>
        <div className="space-y-2">
          <div className="flex h-8 rounded-lg overflow-hidden">
            <div className="bg-green-500 flex items-center justify-center text-white text-sm font-medium" style={{ width: '56.3%' }}>
            </div>
            <div className="bg-yellow-500 flex items-center justify-center text-white text-sm font-medium" style={{ width: '10.7%' }}>
            </div>
            <div className="bg-orange-500 flex items-center justify-center text-white text-sm font-medium" style={{ width: '6.5%' }}>
            </div>
            <div className="bg-red-500 flex items-center justify-center text-white text-sm font-medium" style={{ width: '26.5%' }}>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded"></div>
              <span>Current: $7,373.87</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-yellow-500 rounded"></div>
              <span>Overdue: $1,400.00 (1-15 days)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-orange-500 rounded"></div>
              <span>Overdue: $0.00 (16-30 days)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-orange-500 rounded"></div>
              <span>Overdue: $854.86 (31-45 days)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-red-500 rounded"></div>
              <span>Overdue: $3,461.34 (Above 45 days)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Sales/Expenses Bar Chart */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-800">Sales and Expenses</h2>
          <div className="flex items-center gap-2">
            <select className="px-4 py-2 border border-gray-300 rounded-lg text-sm text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>Last 12 Months</option>
              <option>Last 6 Months</option>
              <option>Last 3 Months</option>
              <option>This Month</option>
            </select>
            <button className="p-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
              </svg>
            </button>
          </div>
        </div>
        <div className="flex gap-6">
          <div className="flex-1 flex items-end justify-between gap-2 h-64">
            {/* Bar Chart */}
            {[
              { label: 'Jan', value: 65 },
              { label: 'Feb', value: 75 },
              { label: 'Mar', value: 55 },
              { label: 'Apr', value: 80 },
              { label: 'May', value: 70 },
              { label: 'Jun', value: 90 },
              { label: 'Jul', value: 85 },
              { label: 'Aug', value: 95 },
            ].map((month, index) => (
              <div key={index} className="flex-1 flex flex-col items-center gap-2">
                <div className="w-full flex justify-end h-full">
                  <div 
                    className="w-full bg-blue-500 rounded-t hover:bg-blue-600 transition-colors"
                    style={{ height: `${((month.value - 40) / 60) * 100}%`, minHeight: '20px' }}
                    title={`${month.label}`}
                  ></div>
                </div>
                <span className="text-xs text-gray-600 font-medium">{month.label}</span>
              </div>
            ))}
          </div>
          <div className="flex flex-col justify-end gap-4 min-w-[200px]">
            <div>
              <p className="text-sm text-gray-600 mb-1">Total Sales</p>
              <p className="text-2xl font-bold text-blue-600">$2,025.87</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Total Receipts</p>
              <p className="text-2xl font-bold text-green-600">$154.13</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

export default Dashboard


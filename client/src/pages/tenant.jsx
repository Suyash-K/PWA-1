import React, { useState } from 'react';

const App = () => {
  const [selectedTenant, setSelectedTenant] = useState(null);

  const tenants = [
    'Tenant 1',
    'Tenant 2',
    'Tenant 3',
    'Tenant 4',
    'Tenant 5',
  ];

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900">
      <div className="relative w-full max-w-md bg-black rounded-3xl shadow-lg overflow-hidden border-8 border-gray-700">
        {/* Phone screen placeholder */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 h-4 w-24 bg-gray-700 rounded-b-xl"></div>
        
        {/* Main content area */}
        <div className="relative z-10 p-6 flex flex-col items-center text-center pt-12">
          <img src="https://path-to-your-logo.png" alt="Mobiliytyx Rewards" className="h-10 mb-6" />
          <h1 className="text-white text-2xl font-bold mb-2">Select tenant</h1>
          <p className="text-gray-400 text-sm mb-8">Select a tenant to log in to</p>

          <div className="w-full space-y-4">
            {tenants.map((tenant, index) => (
              <div
                key={index}
                className={`w-full p-4 rounded-xl cursor-pointer transition-all duration-300 ${
                  selectedTenant === tenant ? 'bg-purple-600 text-white shadow-lg' : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                }`}
                onClick={() => setSelectedTenant(tenant)}
              >
                {tenant}
              </div>
            ))}
          </div>

          <button
            className={`w-full py-4 mt-8 rounded-full font-bold text-white transition-all duration-300 ${
              selectedTenant
                ? 'bg-purple-600 hover:bg-purple-700'
                : 'bg-gray-600 cursor-not-allowed'
            }`}
            disabled={!selectedTenant}
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;
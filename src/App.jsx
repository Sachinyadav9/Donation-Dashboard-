import Dashboard from "./pages/Dashboard";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
     

      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-xl sm:text-2xl font-semibold tracking-wide text-purple-700">
            Donation Dashboard
          </h1>

          <button
            className="px-4 py-2 rounded-md bg-purple-600 hover:bg-purple-700 
                       text-white font-medium transition-all duration-200 shadow-sm"
          >
            Admin Panel
          </button>
        </div>
      </header>

    
      <main className="max-w-7xl mx-auto px-6 py-6">
        <Dashboard />
      </main>
    </div>
  );
}

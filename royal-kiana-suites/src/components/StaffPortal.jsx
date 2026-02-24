const StaffPortal = () => {
  return (
    <section className="relative py-24 bg-background-dark overflow-hidden">
      {/* Decorative Blurred Circles */}
      <div className="absolute top-20 left-10 w-96 h-96 bg-primary/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-white">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Staff Portal
            </h2>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Access your dashboard to manage bookings, guest services, and operations. 
              Streamlined tools for our exceptional team to deliver world-class hospitality.
            </p>
            
            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-3">
                <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-gray-300">Real-time booking management</span>
              </div>
              <div className="flex items-center gap-3">
                <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-gray-300">Guest preferences tracking</span>
              </div>
              <div className="flex items-center gap-3">
                <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-gray-300">Inventory & housekeeping</span>
              </div>
            </div>

            <button className="bg-primary text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-primary/90 transition-all hover:scale-105 shadow-2xl shadow-primary/40">
              Staff Login
            </button>
          </div>

          {/* Right Side - Mock Dashboard */}
          <div className="relative">
            <div className="glass-dark rounded-xl p-6 shadow-2xl">
              {/* Dashboard Header */}
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-white font-bold text-xl">Dashboard Overview</h3>
                <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                  <div className="text-gray-400 text-sm mb-1">Today's Check-ins</div>
                  <div className="text-white text-2xl font-bold">24</div>
                </div>
                <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                  <div className="text-gray-400 text-sm mb-1">Occupancy Rate</div>
                  <div className="text-white text-2xl font-bold">87%</div>
                </div>
                <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                  <div className="text-gray-400 text-sm mb-1">Pending Requests</div>
                  <div className="text-white text-2xl font-bold">12</div>
                </div>
                <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                  <div className="text-gray-400 text-sm mb-1">Staff on Duty</div>
                  <div className="text-white text-2xl font-bold">45</div>
                </div>
              </div>

              {/* Recent Activity */}
              <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                <div className="text-white font-semibold mb-3">Recent Activity</div>
                <div className="space-y-2">
                  <div className="flex items-center gap-3 text-sm">
                    <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                    <span className="text-gray-300">Room 305 - Check-in completed</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                    <span className="text-gray-300">Room 412 - Housekeeping requested</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                    <span className="text-gray-300">Suite 501 - Room service ordered</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StaffPortal;

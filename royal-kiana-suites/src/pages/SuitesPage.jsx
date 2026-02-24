import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

const SuitesPage = () => {
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const [selectedSuite, setSelectedSuite] = useState(null);
  const [nights, setNights] = useState(1);
  const [showModal, setShowModal] = useState(false);

  const suites = [
    {
      id: 'presidential-suite',
      image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=2070&auto=format&fit=crop',
      name: 'Presidential Suite',
      size: '250 sqm',
      beds: 'King Bed',
      guests: '4 Guests',
      price: '$1,200',
      description: 'Experience the pinnacle of luxury in our Presidential Suite with panoramic views of Miami.',
      features: [
        'Panoramic city views',
        'Private terrace',
        'Butler service',
        'Separate living room',
        'Luxury bathroom with jacuzzi',
        'Walk-in closet'
      ]
    },
    {
      id: 'honeymoon-suite',
      image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=2074&auto=format&fit=crop',
      name: 'Honeymoon Suite',
      size: '120 sqm',
      beds: 'King Bed',
      guests: '2 Guests',
      price: '$650',
      description: 'Celebrate your love in our romantic Honeymoon Suite with champagne and spa package.',
      features: [
        'Romantic décor',
        'Private balcony',
        'Champagne on arrival',
        'Rose petal turndown',
        'Couples spa package',
        'In-room dining'
      ]
    },
    {
      id: 'executive-deluxe',
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2070&auto=format&fit=crop',
      name: 'Executive Deluxe',
      size: '85 sqm',
      beds: 'King or Twin Beds',
      guests: '3 Guests',
      price: '$450',
      description: 'Perfect for business travelers with workspace and executive lounge access.',
      features: [
        'Executive lounge access',
        'Work desk',
        'High-speed WiFi',
        'Complimentary breakfast',
        'Meeting room access',
        'Airport transfer'
      ]
    },
    {
      id: 'family-paradise',
      image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=2070&auto=format&fit=crop',
      name: 'Family Paradise',
      size: '180 sqm',
      beds: '2 King Beds',
      guests: '6 Guests',
      price: '$800',
      description: 'Spacious family suite with connecting rooms and kids club access.',
      features: [
        'Connecting rooms',
        'Kids club access',
        'Game console',
        'Kitchenette',
        'Family dining area',
        'Complimentary breakfast'
      ]
    },
    {
      id: 'ocean-view-suite',
      image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=2070&auto=format&fit=crop',
      name: 'Ocean View Suite',
      size: '95 sqm',
      beds: 'King Bed',
      guests: '2 Guests',
      price: '$540',
      description: 'Wake up to breathtaking Atlantic Ocean views from your private balcony.',
      features: [
        'Atlantic Ocean views',
        'Private balcony',
        'Luxury bathroom',
        'Mini bar',
        'Smart TV',
        'Premium toiletries'
      ]
    },
    {
      id: 'garden-villa',
      image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=2070&auto=format&fit=crop',
      name: 'Garden Villa',
      size: '200 sqm',
      beds: 'King Bed',
      guests: '4 Guests',
      price: '$950',
      description: 'Ultimate privacy with private garden, plunge pool, and personal chef service.',
      features: [
        'Private garden',
        'Outdoor shower',
        'Plunge pool',
        'Living room',
        'Dining area',
        'Personal chef available'
      ]
    }
  ];

  const handleViewDetails = (suite) => {
    setSelectedSuite(suite);
    setShowModal(true);
    setNights(1);
  };

  const handleBookNow = (suite, nightsCount) => {
    addToCart({
      ...suite,
      type: 'suite',
      nights: nightsCount
    });
    setShowModal(false);
    navigate('/dashboard');
  };

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden" data-aos="fade-down">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=2070&auto=format&fit=crop"
            alt="Luxury Suites"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/40"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Luxury Suites
          </h1>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto">
            Choose from our collection of elegantly designed suites
          </p>
        </div>
      </section>

      {/* Suites Grid */}
      <section className="py-24 bg-background-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {suites.map((suite, index) => (
              <div 
                key={suite.id}
                className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all group"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <div className="relative h-80 overflow-hidden">
                  <img 
                    src={suite.image}
                    alt={suite.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-primary text-white px-4 py-2 rounded-xl font-bold">
                    {suite.price}
                    <span className="text-sm font-normal block">per night</span>
                  </div>
                </div>
                
                <div className="p-8">
                  <h3 className="text-3xl font-bold text-gray-900 mb-4">
                    {suite.name}
                  </h3>
                  
                  <div className="flex gap-6 mb-6 text-gray-600">
                    <div className="flex items-center gap-2">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                      </svg>
                      <span>{suite.size}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                      </svg>
                      <span>{suite.beds}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                      <span>{suite.guests}</span>
                    </div>
                  </div>

                  <p className="text-gray-600 mb-6">
                    {suite.description}
                  </p>

                  <button
                    onClick={() => handleViewDetails(suite)}
                    className="w-full bg-gradient-to-r from-primary to-secondary text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg hover:shadow-primary/50 transition-all hover:scale-105"
                  >
                    Book Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modal */}
      {showModal && selectedSuite && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/50 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setShowModal(false)}>
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto relative" onClick={(e) => e.stopPropagation()} data-aos="zoom-in">
            {/* Close Button */}
            <button
              onClick={() => setShowModal(false)}
              className="sticky top-4 float-right mr-4 w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors shadow-lg z-10"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Image */}
            <div className="relative h-96">
              <img 
                src={selectedSuite.image}
                alt={selectedSuite.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-4 right-4 bg-primary text-white px-6 py-3 rounded-xl font-bold text-xl">
                {selectedSuite.price}
                <span className="text-sm font-normal block">per night</span>
              </div>
            </div>

            {/* Content */}
            <div className="p-8">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                {selectedSuite.name}
              </h2>

              <div className="flex gap-8 mb-6 text-gray-600">
                <div className="flex items-center gap-2">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                  </svg>
                  <span className="font-semibold">{selectedSuite.size}</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                  </svg>
                  <span className="font-semibold">{selectedSuite.beds}</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                  <span className="font-semibold">{selectedSuite.guests}</span>
                </div>
              </div>

              <p className="text-gray-700 mb-6 leading-relaxed text-lg">
                {selectedSuite.description}
              </p>

              {/* Features */}
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Features</h3>
                <div className="grid grid-cols-2 gap-3">
                  {selectedSuite.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-primary flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Nights Selector */}
              <div className="mb-8 p-6 bg-gray-50 rounded-xl">
                <label className="block text-lg font-bold text-gray-900 mb-4">
                  Select Number of Nights
                </label>
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setNights(Math.max(1, nights - 1))}
                    className="w-12 h-12 bg-white rounded-xl flex items-center justify-center hover:bg-gray-100 transition-colors shadow"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                    </svg>
                  </button>
                  <input
                    type="number"
                    min="1"
                    value={nights}
                    onChange={(e) => setNights(Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-24 text-center px-4 py-3 border-2 border-gray-200 rounded-xl font-bold text-2xl focus:border-primary focus:outline-none"
                  />
                  <button
                    onClick={() => setNights(nights + 1)}
                    className="w-12 h-12 bg-white rounded-xl flex items-center justify-center hover:bg-gray-100 transition-colors shadow"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                  </button>
                  <div className="ml-auto text-right">
                    <p className="text-sm text-gray-600">Total Price</p>
                    <p className="text-3xl font-bold text-primary">
                      ${(parseFloat(selectedSuite.price.replace('$', '').replace(',', '')) * nights).toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4">
                <button
                  onClick={() => handleBookNow(selectedSuite, nights)}
                  className="flex-1 bg-gradient-to-r from-primary to-secondary text-white px-8 py-4 rounded-xl font-bold text-lg hover:shadow-2xl hover:shadow-primary/50 transition-all hover:scale-105"
                >
                  Complete Booking
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* All Suites Include */}
      <section className="py-24 bg-white" data-aos="fade-up">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
            All Suites Include
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: '📶', text: 'High-Speed WiFi' },
              { icon: '🍳', text: 'Daily Breakfast' },
              { icon: '🧖', text: 'Spa Access' },
              { icon: '🚗', text: 'Valet Parking' },
              { icon: '🏊', text: 'Pool Access' },
              { icon: '💪', text: 'Fitness Center' },
              { icon: '🛎️', text: '24/7 Concierge' },
              { icon: '🧹', text: 'Daily Housekeeping' }
            ].map((item, index) => (
              <div key={index} className="text-center" data-aos="zoom-in" data-aos-delay={index * 50}>
                <div className="text-5xl mb-3">{item.icon}</div>
                <div className="font-semibold text-gray-700">{item.text}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default SuitesPage;
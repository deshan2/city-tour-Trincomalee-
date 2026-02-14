import React, { useState } from 'react';
import { MapPin } from 'lucide-react';

const provinces = [
  { name: 'Eastern', coords: '8.5874,81.2152', description: 'Home to Trincomalee and pristine beaches.' },
  { name: 'Central', coords: '7.2906,80.6337', description: 'Cultural heart with Kandy and Sigiriya.' },
  { name: 'Southern', coords: '6.0535,80.2210', description: 'Galle Fort and whale watching in Mirissa.' },
  { name: 'Uva', coords: '6.9934,81.0550', description: 'Ella gap and scenic tea plantations.' },
  { name: 'Western', coords: '6.9271,79.8612', description: 'Commercial capital Colombo and nightlife.' },
  { name: 'Northern', coords: '9.6615,80.0255', description: 'Unique culture and history in Jaffna.' },
];

const InteractiveMap: React.FC = () => {
  const [activeProvince, setActiveProvince] = useState(provinces[0]);

  return (
    <div className="bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden flex flex-col lg:flex-row h-[600px]">
      {/* Sidebar */}
      <div className="lg:w-1/3 p-6 lg:p-8 bg-gray-50 overflow-y-auto">
        <h3 className="text-2xl font-bold text-gray-900 mb-2">Explore by Province</h3>
        <p className="text-gray-600 mb-6 text-sm">Select a region to see it on the map.</p>
        
        <div className="space-y-3">
          {provinces.map((province) => (
            <button
              key={province.name}
              onClick={() => setActiveProvince(province)}
              className={`w-full text-left p-4 rounded-xl transition-all duration-200 flex items-start gap-3 ${
                activeProvince.name === province.name
                  ? 'bg-teal-600 text-white shadow-md transform scale-[1.02]'
                  : 'bg-white text-gray-700 hover:bg-teal-50 border border-gray-200'
              }`}
            >
              <MapPin className={`w-5 h-5 mt-0.5 ${activeProvince.name === province.name ? 'text-teal-200' : 'text-teal-600'}`} />
              <div>
                <span className="font-semibold block">{province.name} Province</span>
                <span className={`text-xs ${activeProvince.name === province.name ? 'text-teal-100' : 'text-gray-500'}`}>
                  {province.description}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Map Preview */}
      <div className="lg:w-2/3 relative bg-gray-200 h-full">
        <iframe
          width="100%"
          height="100%"
          style={{ border: 0 }}
          loading="lazy"
          allowFullScreen
          src={`https://www.google.com/maps/embed/v1/place?key=YOUR_API_KEY&q=${activeProvince.name}+Province,Sri+Lanka&zoom=9`}
          className="w-full h-full grayscale hover:grayscale-0 transition-all duration-500"
          title="Map Preview"
        >
          {/* Note: In a real app, you would need a valid Google Maps Embed API Key. 
              For demo purposes, this iframe might show a placeholder or error if no key is provided. 
              Alternatively, use a static image map or Leaflet.js */}
        </iframe>
        <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-md p-4 rounded-xl shadow-lg max-w-xs">
          <h4 className="font-bold text-gray-900">{activeProvince.name}</h4>
          <p className="text-sm text-gray-600 mt-1">Discover amazing destinations in this region.</p>
        </div>
      </div>
    </div>
  );
};

export default InteractiveMap;
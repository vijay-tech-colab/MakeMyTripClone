import React from "react";

// Example data (replace images with real ones)
const flights = [
  {
    city: "Chennai Flights",
    routes: "Via - Delhi, Mumbai, Coimbatore, Madurai",
    img: "https://picsum.photos/60/60?random=1",
  },
  {
    city: "Goa Flights",
    routes: "Via - Delhi , Mumbai, Bangalore, Ahmedabad",
    img: "https://picsum.photos/60/60?random=2",
  },
  {
    city: "Mumbai Flights",
    routes: "Via - Delhi, Bangalore, Chennai, Ahmedabad",
    img: "https://picsum.photos/60/60?random=3",
  },
  {
    city: "Hyderabad Flights",
    routes: "Via - Chennai, Mumbai, Bangalore, Delhi",
    img: "https://picsum.photos/60/60?random=4",
  },
  {
    city: "Delhi Flights",
    routes: "Via - Mumbai, Pune, Bangalore, Chennai",
    img: "https://picsum.photos/60/60?random=5",
  },
  {
    city: "Pune Flights",
    routes: "Via - Delhi, Bangalore, Chennai, Ahmedabad",
    img: "https://picsum.photos/60/60?random=6",
  },
  {
    city: "Kolkata Flights",
    routes: "Via - Delhi, Mumbai, Bangalore, Pune",
    img: "https://picsum.photos/60/60?random=7",
  },
  {
    city: "Bangalore Flights",
    routes: "Via - Delhi, Pune, Mumbai, Kolkata",
    img: "https://picsum.photos/60/60?random=8",
  },
  {
    city: "Jaipur Flights",
    routes: "Via - Mumbai, Delhi, Pune, Bangalore",
    img: "https://picsum.photos/60/60?random=9",
  },
];

const FlightRoutes = () => {
  return (
    <div className="bg-white shadow rounded-lg p-6 max-w-5xl  mx-auto my-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-4 gap-x-8">
        {flights.map((flight, index) => (
          <div key={index} className="flex items-center gap-3">
            <img
              src={flight.img}
              alt={flight.city}
              className="w-12 h-12 rounded-full object-cover border"
            />
            <div>
              <h3 className="text-sm font-semibold">{flight.city}</h3>
              <p className="text-xs text-gray-600">{flight.routes}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FlightRoutes;

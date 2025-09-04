import React, { useState } from "react";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import desktop from '../assets/images/Desktop-Pilgrimage-29Aug.avif'

const offers = [
  { id: 1, category: "INTL FLIGHTS", title: "LIVE NOW:", desc: "Up to 35% OFF* on your international trips.", img: desktop },
  { id: 2, category: "INTL HOTELS", title: "FOR INTERNATIONAL HOTELS:", desc: "Grab Up to 35% OFF*", img: desktop },
  { id: 3, category: "HOLIDAYS", title: "Cultural Pilgrimages", desc: "Explore India with special discounts.", img: desktop },
  { id: 4, category: "INTL FLIGHTS", title: "FOR INTERNATIONAL FLIGHTS:", desc: "Grab Up to ₹15,000 OFF*", img: desktop },
  { id: 5, category: "INTL FLIGHTS", title: "Commemorating 75 Years of Diners Club:", desc: "Get Up to ₹10,000 OFF* on Flights and Hotels.", img: desktop },
  { id: 6, category: "HOLIDAYS", title: "Festive Season Trips:", desc: "Special packages at best prices.", img: desktop },
  { id: 7, category: "INTL HOTELS", title: "Luxury Resorts:", desc: "Up to 25% OFF*", img: desktop },
  { id: 8, category: "CABS", title: "Daily Rides:", desc: "Flat ₹100 OFF*", img: desktop },
  { id: 1, category: "INTL FLIGHTS", title: "LIVE NOW:", desc: "Up to 35% OFF* on your international trips.", img: desktop },
  { id: 2, category: "INTL HOTELS", title: "FOR INTERNATIONAL HOTELS:", desc: "Grab Up to 35% OFF*", img: desktop },
  { id: 3, category: "HOLIDAYS", title: "Cultural Pilgrimages", desc: "Explore India with special discounts.", img: desktop },
  { id: 4, category: "INTL FLIGHTS", title: "FOR INTERNATIONAL FLIGHTS:", desc: "Grab Up to ₹15,000 OFF*", img: desktop },
  { id: 5, category: "INTL FLIGHTS", title: "Commemorating 75 Years of Diners Club:", desc: "Get Up to ₹10,000 OFF* on Flights and Hotels.", img: desktop },
  { id: 6, category: "HOLIDAYS", title: "Festive Season Trips:", desc: "Special packages at best prices.", img: desktop },
  { id: 7, category: "INTL HOTELS", title: "Luxury Resorts:", desc: "Up to 25% OFF*", img: desktop },
  { id: 8, category: "CABS", title: "Daily Rides:", desc: "Flat ₹100 OFF*", img: desktop },
];

// 🔹 Single Offer Card
const OfferCard = ({ offer }) => (
  <div className="bg-white rounded-lg shadow hover:shadow-md transition p-3 cursor-pointer flex gap-3">
    <img src={offer.img} alt={offer.title} className="w-20 h-20 object-cover rounded-md" />
    <div className="flex flex-col justify-between flex-1">
      <div>
        <div className="flex justify-between items-center text-[10px] text-gray-500 mb-1">
          <span>{offer.category}</span>
          <span>T&C'S APPLY</span>
        </div>
        <h3 className="text-sm font-bold mb-1">{offer.title}</h3>
        <p className="text-xs text-gray-600">{offer.desc}</p>
      </div>
      <button
        onClick={() => alert(`Booking offer: ${offer.title}`)}
        className="text-xs font-semibold text-blue-600 hover:underline mt-2 self-end"
      >
        BOOK NOW
      </button>
    </div>
  </div>
);

const OffersSection = () => {
  const [page, setPage] = useState(0);
  const itemsPerPage = 6; // 3 cols × 2 rows
  const totalPages = Math.ceil(offers.length / itemsPerPage);

  const handlePrev = () => {
    if (page > 0) setPage(page - 1);
  };

  const handleNext = () => {
    if (page < totalPages - 1) setPage(page + 1);
  };

  const currentOffers = offers.slice(page * itemsPerPage, (page + 1) * itemsPerPage);

  return (
    <div className="bg-white rounded-lg shadow p-10 relative max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-3xl font-bold">Offers</h2>
        <div className="flex gap-4 text-sm h-auto justify-center items-center">
          {[
            "All Offers",
            "Flights",
            "Hotels",
            "Holidays",
            "Trains",
            "Visa",
            "Cabs",
            "Bank Offers",
          ].map((tab, idx) => (
            <span
              key={idx}
              className={`cursor-pointer ${
                idx === 0
                  ? "text-blue-600 font-semibold border-b-2 border-blue-600"
                  : "text-gray-600 hover:text-blue-600"
              }`}
            >
              {tab}
            </span>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <a href="#" className="text-blue-600 font-semibold text-sm">
            VIEW ALL <ArrowRight className="inline" />
          </a>
          <div className="flex items-center rounded-2xl border border-blue-600 overflow-hidden">
            <button
              onClick={handlePrev}
              disabled={page === 0}
              className="bg-white w-8 h-8 flex items-center justify-center hover:bg-blue-50 text-blue-600 disabled:opacity-40"
            >
              <ChevronLeft />
            </button>
            <button
              onClick={handleNext}
              disabled={page === totalPages - 1}
              className="bg-white w-8 h-8 flex items-center justify-center hover:bg-blue-50 text-blue-600 disabled:opacity-40"
            >
              <ChevronRight />
            </button>
          </div>
        </div>
      </div>

      {/* Grid of Offers */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {currentOffers.map((offer) => (
          <OfferCard key={offer.id} offer={offer} />
        ))}
      </div>
    </div>
  );
};

export default OffersSection;

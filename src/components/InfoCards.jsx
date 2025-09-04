import React from "react";
import vande from '../assets/images/Vande-Flight-10072020.png'
import web from '../assets/images/web-check-in-116x116-23062020.png'
const data = [
  {
    id: 1,
    title: "Special Offer",
    desc: "Get up to 50% OFF on your next trip booking. Limited time offer!",
    img: vande,
    link: "#",
  },
  {
    id: 2,
    title: "Exclusive Deal",
    desc: "Book hotels worldwide and save up to 40% instantly.",
    img: web,
    link: "#",
  },
];

const InfoCards = () => {
  return (
    <div className="flex justify-center items-center max-w-4xl mx-auto py-6">
      <div className="flex gap-6 flex-wrap justify-center">
        {data.map((item) => (
          <div
            key={item.id}
            className="flex bg-white rounded-lg shadow p-3 items-center gap-3 w-100"
          >
            {/* Left Image */}
            <div className="w-20 h-15 flex-shrink-0">
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-full rounded-lg object-cover"
              />
            </div>

            {/* Right Content */}
            <div className="flex flex-col">
              <h2 className="text-sm font-bold mb-1">{item.title}</h2>
              <p className="text-xs text-gray-600 mb-2">{item.desc}</p>
              <a
                href={item.link}
                className="text-blue-600 text-xs font-semibold hover:underline"
              >
                Learn More 
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InfoCards;

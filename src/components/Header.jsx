import { useState, useEffect } from "react";
import key from '../assets/images/key-svgrepo-com.svg';
import mybiz from '../assets/images/images.png';
import download from '../assets/images/download.png';
import { ChevronDown, Menu, X } from "lucide-react"; // Menu = open, X = close
import FlightSearch from '../pages/Main';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false); // sidebar state

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div>
<header className={`w-full fixed top-0 left-0 z-50 transition-all duration-300
  ${isScrolled ? "bg-white text-black shadow-md" : "bg-transparent text-white"}`}>
        <div className="max-w-7xl mx-auto px-6 py-2 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img
              src="https://promos.makemytrip.com/Growth/Images/1x/mmt_dt_top_icon.png"
              alt="MakeMyTrip Logo"
              className="h-9"
            />
          </div>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <div>
              <a href="#" className="flex items-center gap-2 hover:text-blue-400">
                <img
                  src={key}
                  alt="List Property"
                  className="h-6 w-6 rounded-full object-cover bg-gray-100/10 rotate-180"
                />
                <div className="flex flex-col">
                  <span className="text-[12px]">List Your Property</span>
                  <span className="text-[10px] text-gray-400">Grow your business!</span>
                </div>
              </a>
            </div>

            <div className='px-2 border-x border-dotted border-gray-100 bg-gray-50/10'>
              <a href="#" className="flex items-center gap-2 hover:text-blue-400">
                <img
                  src={mybiz}
                  alt="myBiz"
                  className="h-6 w-8"
                />
                <div className="flex flex-col">
                  <span className="text-[12px]">Introducing myBiz</span>
                  <span className="text-[10px] text-gray-400">
                    Business Travel Solution
                  </span>
                </div>
              </a>
            </div>

            <div>
              <a href="#" className="flex items-center gap-2 hover:text-blue-400">
                <img
                  src={download}
                  alt="My Trips"
                  className="h-6 w-6 rounded-full object-cover"
                />
                <div className="flex flex-col">
                  <span className="text-[12px]">My Trips</span>
                  <span className="text-[10px] text-gray-400">
                    Manage your bookings
                  </span>
                </div>
              </a>
            </div>

            <div className="flex items-center gap-3">
              <button className="bg-gradient-to-r from-blue-300 to-blue-700 hover:bg-blue-700 px-4 py-2 rounded-xs text-[12px] font-medium flex items-center text-white">
                Login or Create Account
                <ChevronDown className="h-4 w-4 ml-1" />
              </button>

              <div className="flex items-center gap-2 bg-gray-50/20 px-3 py-2 rounded-xs text-[10px]">
                <img
                  src="https://flagcdn.com/w20/in.png"
                  alt="India flag"
                  className="h-4 w-5 rounded-sm"
                />
                INR | English
                <ChevronDown className="h-4 w-4 ml-1" />
              </div>
            </div>
          </nav>

          {/* Mobile hamburger */}
          <div className="md:hidden">
            <button onClick={() => setSidebarOpen(true)}>
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>

        {/* Mobile Sidebar */}
        <div className={`fixed top-0 left-0 w-64 h-full bg-white shadow-lg z-50 transform transition-transform duration-300 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>
          <div className="flex justify-between items-center px-4 py-3 border-b">
            <span className="font-semibold text-lg">Menu</span>
            <button onClick={() => setSidebarOpen(false)}>
              <X className="h-6 w-6" />
            </button>
          </div>
          <div className="flex flex-col p-4 gap-4">
            <a href="#" className="hover:text-blue-600">List Your Property</a>
            <a href="#" className="hover:text-blue-600">Introducing myBiz</a>
            <a href="#" className="hover:text-blue-600">My Trips</a>
            <a href="#" className="hover:text-blue-600">Login or Create Account</a>
            <a href="#" className="hover:text-blue-600">INR | English</a>
          </div>
        </div>

        {/* Overlay */}
        {sidebarOpen && <div onClick={() => setSidebarOpen(false)} className="fixed inset-0 bg-black/30 z-40"></div>}
      </header>

      {/* Spacer */}
      <div className="h-20 md:h-16"></div>

      <FlightSearch/>
    </div>
  );
}

import React from "react";
import qrCode from "../assets/images/dt_app_download_qr.png"

const DownloadApp = () => {
  return (
    <div className="bg-white shadow rounded-lg p-6 flex flex-col lg:flex-row justify-between items-center gap-6 max-w-5xl  mx-auto">
      {/* Left Section */}
      <div className="flex flex-col gap-4 w-full lg:w-2/3">
        <div>
          <h2 className="text-xl font-bold">Download App Now !</h2>
          <p className="text-sm text-gray-600">
            Use code <span className="font-semibold">WELCOMEMMT</span> and get{" "}
            <span className="font-bold">FLAT 12% OFF*</span> on your first domestic flight booking
          </p>
        </div>

        {/* Phone Input */}
        <div className="flex border rounded-md overflow-hidden max-w-md">
          <span className="flex items-center bg-gray-100 px-2 text-sm text-gray-700">
            🇮🇳 +91
          </span>
          <input
            type="text"
            placeholder="Enter Mobile number"
            className="flex-1 px-3 py-2 outline-none text-sm"
          />
          <button className="bg-blue-600 text-white px-4 font-semibold text-sm hover:bg-blue-700">
            GET APP LINK
          </button>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex flex-col items-center gap-3">
        <div className="flex gap-2">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
            alt="Google Play"
            className="h-10"
          />
          <img
            src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
            alt="App Store"
            className="h-10"
          />
        </div>
        <img src={qrCode} alt="QR Code" className="h-24 w-24" />
      </div>
    </div>
  );
};

export default DownloadApp;

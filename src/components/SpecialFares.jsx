const SpecialFares = () => {
    const fares = [
        { name: "Regular", desc: "Regular fares", active: true },
        { name: "Student", desc: "Extra discounts/baggage" },
        { name: "Senior Citizen", desc: "Up to ₹600 off" },
        { name: "Armed Forces", desc: "Up to ₹600 off" },
        { name: "Doctor and Nurses", desc: "Up to ₹600 off" },
    ];

    return (
        <div className="flex gap-3 py-3">
            <div>
                <h1 className="text-xs font-bold">
                    Select a special fare
                </h1>
                <p className="text-xs font-bold bg-gradient-to-r from-blue-800 to-blue-600 text-center p-2 text-white">EXTRA SAVINGS</p>
            </div>
            {fares.map((fare, i) => (
                <label
                    key={i}
                    className={`flex flex-col border rounded-xl px-4 py-2 cursor-pointer min-w-[140px] transition hover:shadow ${fare.active ? "bg-blue-50 border-blue-500" : "border-gray-200"
                        }`}
                >
                    <div className="flex items-center gap-2">
                        <input
                            type="radio"
                            name="fareOption"
                            defaultChecked={fare.active}
                            className="h-4 w-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                        />
                        <h5 className="text-sm font-medium">{fare.name}</h5>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">{fare.desc}</p>
                </label>
            ))}
        </div>
    );
};

export default SpecialFares
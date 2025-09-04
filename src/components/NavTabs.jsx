
import {
    Plane, Building2, Home, Gift, Train, Bus, Car, Ticket,
    FileText, Ship, CreditCard, Shield,
    ChevronDown
} from "lucide-react";
const NavTabs = () => {
    const tabs = [
        { name: "Flights", active: true, icon: Plane },
        { name: "Hotels", icon: Building2 },
        { name: "Homestays & Villas", icon: Home },
        { name: "Holiday Packages", icon: Gift },
        { name: "Trains", icon: Train },
        { name: "Buses", icon: Bus },
        { name: "Cabs", icon: Car },
        { name: "Tours & Attractions", badge: "new", icon: Ticket },
        { name: "Visa", badge: "new", icon: FileText },
        { name: "Cruise", badge: "new", icon: Ship },
        { name: "Forex Card & Currency", icon: CreditCard },
        { name: "Travel Insurance", icon: Shield },
    ];

    return (
        <div className="flex justify-center gap-6 bg-white shadow p-4 rounded-xl overflow-x-auto absolute -top-10 left-1/2 -translate-x-1/2 w-[90%]">
            {tabs.map((tab, i) => {
                const Icon = tab.icon;
                return (
                    <div
                        key={i}
                        className={`flex flex-col items-center justify-center relative cursor-pointer text-center ${tab.active ? "text-blue-600 font-semibold" : "text-gray-600"
                            }`}
                    >
                        {/* Icon */}
                        <Icon className="h-6 w-6 mb-1" />

                        {/* Name */}
                        <span className="text-xs">{tab.name}</span>

                        {/* Badge */}
                        {tab.badge && (
                            <span className="absolute -top-2 right-1/2 translate-x-1/2 bg-pink-600 text-white text-[10px] px-1 rounded">
                                {tab.badge}
                            </span>
                        )}

                        {/* Active underline */}
                        {tab.active && (
                            <span className="w-full h-[2px] bg-blue-600 mt-1 rounded"></span>
                        )}
                    </div>
                );
            })}
        </div>

    );
};

export default NavTabs
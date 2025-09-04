
import {
    Plane, Building2, Home, Gift, Train, Bus, Car, Ticket,
    FileText, Ship, CreditCard, Shield,
    ChevronDown
} from "lucide-react";

const FlightSearchForm = () => (
    <div className="grid grid-cols-5 border rounded-md overflow-hidden divide-x divide-gray-200 border-gray-200">
        <div className="p-3">
            <p className="text-xs text-gray-500">From</p>
            <h4 className="font-bold text-xl">Delhi</h4>
            <p className="text-xs text-gray-500">DEL, Delhi Airport India</p>
        </div>
        <div className="p-3">
            <p className="text-xs text-gray-500">To</p>
            <h4 className="font-bold text-xl">Mumbai</h4>
            <p className="text-xs text-gray-500">
                BOM, Chhatrapati Shivaji International…
            </p>
        </div>
        <div className="p-3">
            <p className="text-xs text-gray-500">Departure <ChevronDown className="h-4 w-4 ml-1 inline" /></p>
            <h4 className="font-bold text-xl">5 Sep’25</h4>
            <p className="text-xs text-gray-500">Friday</p>
        </div>
        <div className="p-3">
            <p className="text-xs text-gray-500">Return <ChevronDown className="h-4 w-4 ml-1 inline" /></p>
            <h4 className="text-gray-400 font-semibold text-sm">
                Tap to add a return date
            </h4>
            <p className="text-xs text-gray-500">for bigger discounts</p>
        </div>
        <div className="p-3">
            <p className="text-xs text-gray-500 ">Travellers & Class <ChevronDown className="h-4 w-4 ml-1 inline" /></p>
            <h4 className="font-bold text-xl">1 Traveller</h4>
            <p className="text-xs text-gray-500">Economy/Premium Economy</p>
        </div>
    </div>
);

export default FlightSearchForm
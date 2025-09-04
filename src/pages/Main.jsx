import {
    Plane, Building2, Home, Gift, Train, Bus, Car, Ticket,
    FileText, Ship, CreditCard, Shield,
    ChevronDown
} from "lucide-react";
import SearchButton from "../components/SearchBtn";
import FlexiFlyOption from "../components/FlexiFlyOption";
import SpecialFares from "../components/SpecialFares";
import FlightSearchForm from "../components/FlightSearchForm";
import TripTypeSelector from "../components/TripTypeSelector";
import NavTabs from "../components/NavTabs";








export default function FlightSearch() {
    return (
        <div className="max-w-5xl mx-auto p-10 bg-white rounded-xl shadow  relative my-20">
            <NavTabs />
            <TripTypeSelector />
            <FlightSearchForm />
            <div>
                <p className="text-xs font-semibold text-green-600">EXTRA SAVINGS</p>
                <SpecialFares />
            </div>
            <FlexiFlyOption />
            <SearchButton />
        </div>
    );
}

import { useState } from "react";
import { X, MapPin, Search, Utensils, Stethoscope, Hotel, Toilet, Droplet, ShoppingBag, Tent, Bus, Phone, Warehouse, Shield, Shirt, Camera, Info } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useLanguage } from "@/contexts/LanguageContext";

interface Facility {
  id: string;
  type: string;
  name: string;
  distance: string;
  address: string;
  timings: string;
  phone?: string;
  icon: React.ReactNode;
}

const facilities: Facility[] = [
  // Medical Facilities
  {
    id: "1",
    type: "medical",
    name: "Ramkund Central Hospital",
    distance: "0.3 km",
    address: "Near Ramkund Ghat, Panchavati",
    timings: "24/7",
    phone: "0253-2523456",
    icon: <Stethoscope className="w-5 h-5" />,
  },
  {
    id: "2",
    type: "medical",
    name: "Tapovan Ayurvedic Centre",
    distance: "0.8 km",
    address: "Tapovan Road, Near Sita Gufa",
    timings: "6:00 AM - 10:00 PM",
    icon: <Stethoscope className="w-5 h-5" />,
  },
  {
    id: "3",
    type: "medical",
    name: "Emergency First Aid - Trimbakeshwar",
    distance: "1.2 km",
    address: "Trimbakeshwar Temple Area",
    timings: "24/7",
    phone: "0253-2523457",
    icon: <Stethoscope className="w-5 h-5" />,
  },
  // Food & Langar
  {
    id: "4",
    type: "food",
    name: "Maha Prasad Bhojanshala",
    distance: "0.2 km",
    address: "Ramkund Main Gate",
    timings: "5:00 AM - 11:00 PM",
    icon: <Utensils className="w-5 h-5" />,
  },
  {
    id: "5",
    type: "food",
    name: "ISKCON Langar Seva",
    distance: "0.5 km",
    address: "Near Kalaram Temple",
    timings: "7:00 AM - 9:00 PM",
    icon: <Utensils className="w-5 h-5" />,
  },
  {
    id: "6",
    type: "food",
    name: "Sant Nirankari Mission Kitchen",
    distance: "0.7 km",
    address: "Sector 8, Mela Ground",
    timings: "24 Hours (Shahi Snan Days)",
    icon: <Utensils className="w-5 h-5" />,
  },
  // Accommodation
  {
    id: "7",
    type: "stay",
    name: "Government Dharamshala Complex",
    distance: "0.4 km",
    address: "Near Godavari Ghat",
    timings: "Check-in: 8 AM - 8 PM",
    phone: "0253-2523500",
    icon: <Hotel className="w-5 h-5" />,
  },
  {
    id: "8",
    type: "stay",
    name: "Panchavati Tent City",
    distance: "1.0 km",
    address: "Panchavati Mela Ground",
    timings: "24/7 Reception",
    icon: <Tent className="w-5 h-5" />,
  },
  {
    id: "9",
    type: "stay",
    name: "Akhara Accommodation Zone",
    distance: "1.5 km",
    address: "Near Tapovan Bridge",
    timings: "Prior Booking Required",
    icon: <Hotel className="w-5 h-5" />,
  },
  // Toilets & Sanitation
  {
    id: "10",
    type: "toilet",
    name: "Sulabh Shauchalaya - Ramkund",
    distance: "0.1 km",
    address: "Ramkund Ghat Entrance",
    timings: "24/7",
    icon: <Toilet className="w-5 h-5" />,
  },
  {
    id: "11",
    type: "toilet",
    name: "Mobile Toilet Block - Tapovan",
    distance: "0.6 km",
    address: "Tapovan Main Road",
    timings: "24/7",
    icon: <Toilet className="w-5 h-5" />,
  },
  // Drinking Water
  {
    id: "12",
    type: "water",
    name: "RO Water Station - Main Ghat",
    distance: "0.1 km",
    address: "Ramkund Ghat Steps",
    timings: "24/7",
    icon: <Droplet className="w-5 h-5" />,
  },
  {
    id: "13",
    type: "water",
    name: "Jal Seva Kendra - Kalaram",
    distance: "0.4 km",
    address: "Kalaram Temple Road",
    timings: "5:00 AM - 11:00 PM",
    icon: <Droplet className="w-5 h-5" />,
  },
  // Transport
  {
    id: "14",
    type: "transport",
    name: "MSRTC Bus Stand",
    distance: "2.0 km",
    address: "Nashik CBS",
    timings: "24/7",
    phone: "0253-2575555",
    icon: <Bus className="w-5 h-5" />,
  },
  {
    id: "15",
    type: "transport",
    name: "Shuttle Bus Point - Mela",
    distance: "0.3 km",
    address: "Near Main Entry Gate 1",
    timings: "5:00 AM - 12:00 AM",
    icon: <Bus className="w-5 h-5" />,
  },
  // Shops & Essentials
  {
    id: "16",
    type: "shop",
    name: "Kumbh Bazaar",
    distance: "0.5 km",
    address: "Sector 3, Mela Ground",
    timings: "6:00 AM - 10:00 PM",
    icon: <ShoppingBag className="w-5 h-5" />,
  },
  {
    id: "17",
    type: "shop",
    name: "Puja Samagri Store",
    distance: "0.2 km",
    address: "Near Ramkund Steps",
    timings: "5:00 AM - 9:00 PM",
    icon: <ShoppingBag className="w-5 h-5" />,
  },
  // Cloakroom
  {
    id: "18",
    type: "cloakroom",
    name: "Luggage Counter - Gate 1",
    distance: "0.1 km",
    address: "Main Entry Gate 1",
    timings: "24/7",
    phone: "0253-2523600",
    icon: <Warehouse className="w-5 h-5" />,
  },
  {
    id: "19",
    type: "cloakroom",
    name: "Cloakroom - Tapovan",
    distance: "0.7 km",
    address: "Tapovan Mela Entry",
    timings: "6:00 AM - 10:00 PM",
    icon: <Warehouse className="w-5 h-5" />,
  },
  // Police & Security
  {
    id: "20",
    type: "police",
    name: "Kumbh Mela Police Control Room",
    distance: "0.4 km",
    address: "Sector 5, Admin Block",
    timings: "24/7",
    phone: "100 / 0253-2523100",
    icon: <Shield className="w-5 h-5" />,
  },
  {
    id: "21",
    type: "police",
    name: "Women Help Desk",
    distance: "0.3 km",
    address: "Near Ramkund Gate 2",
    timings: "24/7",
    phone: "1091",
    icon: <Shield className="w-5 h-5" />,
  },
  // Lost & Found
  {
    id: "22",
    type: "lostandfound",
    name: "Lost & Found Centre",
    distance: "0.5 km",
    address: "Admin Block, Sector 5",
    timings: "24/7",
    phone: "0253-2523700",
    icon: <Info className="w-5 h-5" />,
  },
  // Changing Rooms
  {
    id: "23",
    type: "changing",
    name: "Changing Room Complex - Ramkund",
    distance: "0.1 km",
    address: "Ramkund Ghat",
    timings: "4:00 AM - 10:00 PM",
    icon: <Shirt className="w-5 h-5" />,
  },
  // Photo Booths
  {
    id: "24",
    type: "photo",
    name: "Official Photo Point",
    distance: "0.2 km",
    address: "Near Ramkund Main Steps",
    timings: "6:00 AM - 8:00 PM",
    icon: <Camera className="w-5 h-5" />,
  },
];

interface FacilitiesFinderModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const FacilitiesFinderModal = ({ isOpen, onClose }: FacilitiesFinderModalProps) => {
  const { t } = useLanguage();
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  const filterOptions = [
    { value: "all", labelKey: "all", icon: "🏛️" },
    { value: "medical", labelKey: "medical", icon: "🏥" },
    { value: "food", labelKey: "food", icon: "🍲" },
    { value: "stay", labelKey: "stay", icon: "🏨" },
    { value: "toilet", labelKey: "toilet", icon: "🚻" },
    { value: "water", labelKey: "water", icon: "💧" },
    { value: "transport", labelKey: "transport", icon: "🚌" },
    { value: "shop", labelKey: "shop", icon: "🛒" },
    { value: "cloakroom", labelKey: "cloakroom", icon: "🎒" },
    { value: "police", labelKey: "police", icon: "👮" },
    { value: "lostandfound", labelKey: "lostFound", icon: "🔍" },
    { value: "changing", labelKey: "changing", icon: "👕" },
    { value: "photo", labelKey: "photo", icon: "📸" },
  ];

  const filteredFacilities = facilities.filter((f) => {
    const matchesFilter = filter === "all" || f.type === filter;
    const matchesSearch =
      f.name.toLowerCase().includes(search.toLowerCase()) ||
      f.address.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const getTypeColor = (type: string) => {
    switch (type) {
      case "medical":
        return "bg-red-50 text-red-600 border-red-200";
      case "food":
        return "bg-amber-50 text-amber-700 border-amber-200";
      case "stay":
        return "bg-indigo-50 text-indigo-600 border-indigo-200";
      case "toilet":
        return "bg-emerald-50 text-emerald-600 border-emerald-200";
      case "water":
        return "bg-sky-50 text-sky-600 border-sky-200";
      case "transport":
        return "bg-violet-50 text-violet-600 border-violet-200";
      case "shop":
        return "bg-fuchsia-50 text-fuchsia-600 border-fuchsia-200";
      case "cloakroom":
        return "bg-slate-50 text-slate-600 border-slate-200";
      case "police":
        return "bg-blue-50 text-blue-700 border-blue-200";
      case "lostandfound":
        return "bg-orange-50 text-orange-600 border-orange-200";
      case "changing":
        return "bg-teal-50 text-teal-600 border-teal-200";
      case "photo":
        return "bg-pink-50 text-pink-600 border-pink-200";
      default:
        return "bg-gray-50 text-gray-600 border-gray-200";
    }
  };

  const getBorderColor = (type: string) => {
    switch (type) {
      case "medical": return "border-l-red-500";
      case "food": return "border-l-amber-500";
      case "stay": return "border-l-indigo-500";
      case "toilet": return "border-l-emerald-500";
      case "water": return "border-l-sky-500";
      case "transport": return "border-l-violet-500";
      case "shop": return "border-l-fuchsia-500";
      case "cloakroom": return "border-l-slate-500";
      case "police": return "border-l-blue-600";
      case "lostandfound": return "border-l-orange-500";
      case "changing": return "border-l-teal-500";
      case "photo": return "border-l-pink-500";
      default: return "border-l-gray-400";
    }
  };

  if (!isOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
        onClick={onClose}
      />

      <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none p-4">
        <div className="w-full max-w-5xl max-h-[90vh] bg-gradient-to-b from-white to-orange-50/30 rounded-2xl flex flex-col shadow-2xl pointer-events-auto overflow-hidden border border-orange-100">
          {/* Header */}
          <div className="relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-orange-500 via-orange-600 to-amber-600"></div>
            <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width="40" height="40" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"%3E%3Cpath d="M20 0L40 20L20 40L0 20z" fill="%23fff" fill-opacity="0.1"/%3E%3C/svg%3E")' }}></div>
            <div className="relative p-5 text-center text-white">
              <button
                onClick={onClose}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="text-3xl mb-2">🏛️</div>
              <h3 className="text-xl font-bold">{t("facilities.title")}</h3>
              <p className="text-sm opacity-90 mt-1">{t("facilities.subtitle")}</p>
            </div>
          </div>

          {/* Search & Filter */}
          <div className="p-4 border-b border-orange-100 bg-white/80 backdrop-blur-sm space-y-3">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-orange-400" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t("facilities.searchPlaceholder")}
                className="pl-12 h-12 rounded-xl border-orange-200 focus:border-orange-400 focus:ring-orange-400/20 bg-white shadow-sm"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {filterOptions.map((option) => (
                <button
                  key={option.value}
                  onClick={() => setFilter(option.value)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-1.5 ${
                    filter === option.value
                      ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-md shadow-orange-200"
                      : "bg-white text-gray-600 hover:bg-orange-50 border border-gray-200 hover:border-orange-300"
                  }`}
                >
                  <span>{option.icon}</span>
                  <span className="hidden sm:inline">{t(`facilities.${option.labelKey}`)}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Facilities List */}
          <div className="flex-1 overflow-y-auto p-4 bg-gradient-to-b from-transparent to-orange-50/50">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredFacilities.map((facility) => (
                <div
                  key={facility.id}
                  className={`bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-all border border-gray-100 border-l-4 ${getBorderColor(facility.type)}`}
                >
                  <div className="flex gap-4">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 border ${getTypeColor(facility.type)}`}
                    >
                      {facility.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h5 className="font-semibold text-gray-800 mb-1 truncate">
                        {facility.name}
                      </h5>
                      <div className="flex items-center gap-2 text-sm text-orange-600 font-medium mb-1">
                        <MapPin className="w-3.5 h-3.5" />
                        <span>{facility.distance}</span>
                      </div>
                      <p className="text-xs text-gray-500 mb-1 truncate">
                        📍 {facility.address}
                      </p>
                      <p className="text-xs text-gray-500">
                        ⏰ {facility.timings}
                      </p>
                      {facility.phone && (
                        <a 
                          href={`tel:${facility.phone.split('/')[0].trim()}`}
                          className="inline-flex items-center gap-1 mt-2 text-xs text-blue-600 hover:text-blue-800 font-medium"
                        >
                          <Phone className="w-3 h-3" />
                          {facility.phone}
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {filteredFacilities.length === 0 && (
              <div className="text-center py-16">
                <div className="text-4xl mb-3">🔍</div>
                <p className="text-gray-500">{t("facilities.noResults")}</p>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="bg-gradient-to-r from-orange-50 to-amber-50 border-t border-orange-100 p-3">
            <p className="text-center text-sm text-gray-600">
              {t("facilities.footer")}
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default FacilitiesFinderModal;

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useBooking } from "@/contexts/BookingContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MapPin, Calendar, Clock } from "lucide-react";

export default function TripSearchPanel() {
  const navigate = useNavigate();
  const { setSearchDetails } = useBooking();
  
  const [pickupLocation, setPickupLocation] = useState("");
  const [dropoffLocation, setDropoffLocation] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (pickupLocation && dropoffLocation && date && time) {
      setSearchDetails({ pickupLocation, dropoffLocation, date, time });
      navigate("/cars");
    }
  };

  return (
    <div className="container mx-auto px-6 -mt-24 relative z-20 pb-20">
      <div className="bg-luxury-card border border-border rounded-2xl p-8 shadow-2xl">
        <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="relative">
            <label className="block text-sm font-medium mb-2 text-muted-foreground">
              Pickup Location
            </label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Enter pickup location"
                value={pickupLocation}
                onChange={(e) => setPickupLocation(e.target.value)}
                className="pl-10 bg-luxury-input border-border"
                required
              />
            </div>
          </div>

          <div className="relative">
            <label className="block text-sm font-medium mb-2 text-muted-foreground">
              Drop-off Location
            </label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Enter drop-off location"
                value={dropoffLocation}
                onChange={(e) => setDropoffLocation(e.target.value)}
                className="pl-10 bg-luxury-input border-border"
                required
              />
            </div>
          </div>

          <div className="relative">
            <label className="block text-sm font-medium mb-2 text-muted-foreground">
              Date
            </label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="pl-10 bg-luxury-input border-border"
                required
              />
            </div>
          </div>

          <div className="relative">
            <label className="block text-sm font-medium mb-2 text-muted-foreground">
              Time
            </label>
            <div className="relative">
              <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="pl-10 bg-luxury-input border-border"
                required
              />
            </div>
          </div>

          <div className="md:col-span-4 flex justify-end mt-4">
            <Button 
              type="submit" 
              size="lg"
              className="bg-luxury-purple hover:bg-luxury-purple-dark text-white px-12"
            >
              Search
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

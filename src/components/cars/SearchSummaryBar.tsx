import { useBooking } from "@/contexts/BookingContext";
import { MapPin, Calendar, Clock } from "lucide-react";

export default function SearchSummaryBar() {
  const { booking } = useBooking();

  return (
    <div className="bg-luxury-card border border-border rounded-xl p-6 mb-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="flex items-center gap-3">
          <MapPin className="w-5 h-5 text-luxury-purple flex-shrink-0" />
          <div>
            <p className="text-xs text-muted-foreground">Pickup</p>
            <p className="text-sm font-medium truncate">{booking.pickupLocation}</p>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <MapPin className="w-5 h-5 text-luxury-purple flex-shrink-0" />
          <div>
            <p className="text-xs text-muted-foreground">Drop-off</p>
            <p className="text-sm font-medium truncate">{booking.dropoffLocation}</p>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <Calendar className="w-5 h-5 text-luxury-purple flex-shrink-0" />
          <div>
            <p className="text-xs text-muted-foreground">Date</p>
            <p className="text-sm font-medium">{booking.date}</p>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <Clock className="w-5 h-5 text-luxury-purple flex-shrink-0" />
          <div>
            <p className="text-xs text-muted-foreground">Time</p>
            <p className="text-sm font-medium">{booking.time}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

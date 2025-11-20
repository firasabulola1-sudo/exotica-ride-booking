import { useBooking } from "@/contexts/BookingContext";
import { MapPin, Calendar, Clock } from "lucide-react";

const formatPrice = (price: number) => {
  return `SAR ${price.toLocaleString()}`;
};

export default function TripSummaryCard() {
  const { booking } = useBooking();

  if (!booking.selectedCar) return null;

  return (
    <div className="bg-luxury-card border border-border rounded-xl p-6 sticky top-24">
      <h3 className="text-xl font-bold mb-6">Trip Summary</h3>

      <div className="space-y-4 mb-6">
        <div className="flex items-start gap-3">
          <Calendar className="w-5 h-5 text-luxury-purple flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm text-muted-foreground">Date & Time</p>
            <p className="font-medium">{booking.date} at {booking.time}</p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <MapPin className="w-5 h-5 text-luxury-purple flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm text-muted-foreground">Pickup</p>
            <p className="font-medium">{booking.pickupLocation}</p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <MapPin className="w-5 h-5 text-luxury-purple flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm text-muted-foreground">Drop-off</p>
            <p className="font-medium">{booking.dropoffLocation}</p>
          </div>
        </div>
      </div>

      <div className="border-t border-border pt-6">
        <div className="flex items-center gap-4 mb-4">
          <img
            src={booking.selectedCar.imageUrl}
            alt={booking.selectedCar.name}
            className="w-20 h-16 object-contain rounded-lg"
          />
          <div>
            <p className="font-bold">{booking.selectedCar.name}</p>
            <p className="text-sm text-muted-foreground">{booking.selectedCar.description}</p>
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-border">
          <span className="text-muted-foreground">Total Price</span>
          <span className="text-2xl font-bold text-luxury-purple">{formatPrice(booking.selectedCar.price)}</span>
        </div>
      </div>
    </div>
  );
}

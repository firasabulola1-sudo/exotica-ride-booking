import { useNavigate } from "react-router-dom";
import { useBooking } from "@/contexts/BookingContext";
import { Car } from "@/contexts/BookingContext";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Users, Luggage } from "lucide-react";

const formatPrice = (price: number) => {
  return `SAR ${price.toLocaleString()}`;
};

interface CarCardProps {
  car: Car;
}

export default function CarCard({ car }: CarCardProps) {
  const navigate = useNavigate();
  const { setSelectedCar } = useBooking();

  const handleChoose = () => {
    setSelectedCar(car);
    navigate("/rider-info");
  };

  return (
    <div className="bg-luxury-card border border-border rounded-xl p-6 hover:border-luxury-purple transition-colors">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        <div className="md:col-span-3 relative">
          <Badge 
            className="absolute top-0 left-0 z-10 bg-luxury-purple text-white border-0 uppercase text-xs font-semibold"
          >
            {car.class} Class
          </Badge>
          <img
            src={car.imageUrl}
            alt={car.name}
            className="w-full h-40 object-contain rounded-lg"
          />
        </div>

        <div className="md:col-span-6">
          <h3 className="text-2xl font-bold mb-2">{car.name}</h3>
          <p className="text-muted-foreground mb-4">{car.description}</p>
          
          <div className="flex items-center gap-6 text-sm">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-muted-foreground" />
              <span>{car.passengers} passengers</span>
            </div>
            <div className="flex items-center gap-2">
              <Luggage className="w-4 h-4 text-muted-foreground" />
              <span>{car.luggage} luggage</span>
            </div>
          </div>
        </div>

        <div className="md:col-span-3 text-center md:text-right">
          <div className="mb-4">
            <span className="text-3xl font-bold">{formatPrice(car.price)}</span>
          </div>
          <Button 
            onClick={handleChoose}
            className="bg-luxury-purple hover:bg-luxury-purple-dark text-white w-full md:w-auto"
          >
            Choose
          </Button>
        </div>
      </div>
    </div>
  );
}

import { Car } from "@/contexts/BookingContext";
import lexusEs350 from "@/assets/cars/lexus-es350.png";
import rangeRoverVogue from "@/assets/cars/range-rover-vogue.png";
import nissanPatrol from "@/assets/cars/nissan-patrol.png";
import mercedesC200 from "@/assets/cars/mercedes-c200.png";
import mercedesS500 from "@/assets/cars/mercedes-s500.png";
import genesisG90 from "@/assets/cars/genesis-g90.png";

export const carsData: Car[] = [
  {
    id: "lexus-es350",
    name: "Lexus ES350",
    description: "2025 Model - Gold Class",
    passengers: 4,
    luggage: 4,
    price: 234,
    originalPrice: 260,
    imageUrl: lexusEs350,
  },
  {
    id: "mercedes-c200",
    name: "Mercedes C200",
    description: "2025 Model - Gold Class",
    passengers: 4,
    luggage: 3,
    price: 220,
    originalPrice: 245,
    imageUrl: mercedesC200,
  },
  {
    id: "genesis-g90",
    name: "Genesis G90",
    description: "2025 Model - Majestic Class",
    passengers: 4,
    luggage: 4,
    price: 270,
    originalPrice: 300,
    imageUrl: genesisG90,
  },
  {
    id: "mercedes-s500",
    name: "Mercedes S500",
    description: "2025 Model - Elite Class",
    passengers: 4,
    luggage: 4,
    price: 320,
    originalPrice: 350,
    imageUrl: mercedesS500,
  },
  {
    id: "range-rover-vogue",
    name: "Range Rover Vogue",
    description: "2025 Model - Elite Class",
    passengers: 5,
    luggage: 5,
    price: 350,
    originalPrice: 380,
    imageUrl: rangeRoverVogue,
  },
  {
    id: "nissan-patrol",
    name: "Nissan Patrol",
    description: "2025 Model - Elite Class",
    passengers: 7,
    luggage: 6,
    price: 310,
    originalPrice: 340,
    imageUrl: nissanPatrol,
  },
];

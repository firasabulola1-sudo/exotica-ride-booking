import { Car } from "@/contexts/BookingContext";
import lexusEs350 from "@/assets/cars/lexus-es350.png";
import mercedesC200 from "@/assets/cars/mercedes-c200.png";
import bmw530i from "@/assets/cars/bmw-530i.png";
import genesisG80 from "@/assets/cars/genesis-g80.png";
import rangeRoverVogue from "@/assets/cars/range-rover-vogue.png";
import nissanPatrol from "@/assets/cars/nissan-patrol.png";
import mercedesS500 from "@/assets/cars/mercedes-s500.png";

export const carsData: Car[] = [
  {
    id: "lexus-es350",
    name: "Lexus ES350",
    description: "2025 Model – Gold Class",
    class: "Gold",
    passengers: 4,
    luggage: 4,
    price: 1280,
    imageUrl: lexusEs350,
  },
  {
    id: "mercedes-c200",
    name: "Mercedes C200",
    description: "2025 Model – Gold Class",
    class: "Gold",
    passengers: 4,
    luggage: 3,
    price: 1200,
    imageUrl: mercedesC200,
  },
  {
    id: "bmw-530i",
    name: "BMW 530i",
    description: "2025 Model – Majestic Class",
    class: "Majestic",
    passengers: 4,
    luggage: 4,
    price: 1400,
    imageUrl: bmw530i,
  },
  {
    id: "genesis-g80",
    name: "Genesis G80",
    description: "2025 Model – Majestic Class",
    class: "Majestic",
    passengers: 4,
    luggage: 4,
    price: 1320,
    imageUrl: genesisG80,
  },
  {
    id: "range-rover-vogue",
    name: "Range Rover Vogue",
    description: "2025 Model – Elite Class",
    class: "Elite",
    passengers: 4,
    luggage: 4,
    price: 3800,
    imageUrl: rangeRoverVogue,
  },
  {
    id: "nissan-patrol",
    name: "Nissan Patrol",
    description: "2025 Model – Elite Class",
    class: "Elite",
    passengers: 7,
    luggage: 5,
    price: 3120,
    imageUrl: nissanPatrol,
  },
  {
    id: "mercedes-s500",
    name: "Mercedes S500",
    description: "2025 Model – Elite Class",
    class: "Elite",
    passengers: 4,
    luggage: 4,
    price: 4600,
    imageUrl: mercedesS500,
  },
];

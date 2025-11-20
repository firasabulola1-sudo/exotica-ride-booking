import { Car } from "@/contexts/BookingContext";
import lexusEs350 from "@/assets/cars/lexus-es350.png";
import mercedesC200 from "@/assets/cars/mercedes-c200.png";
import genesisG80 from "@/assets/cars/genesis-g80.png";
import bmw5Series from "@/assets/cars/bmw-5-series.png";
import mercedesE200 from "@/assets/cars/mercedes-e200.png";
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
    price: 936,
    imageUrl: lexusEs350,
  },
  {
    id: "mercedes-c200",
    name: "Mercedes C200",
    description: "2025 Model – Gold Class",
    class: "Gold",
    passengers: 4,
    luggage: 3,
    price: 880,
    imageUrl: mercedesC200,
  },
  {
    id: "genesis-g80",
    name: "Genesis G80",
    description: "2025 Model – Majestic Class",
    class: "Majestic",
    passengers: 4,
    luggage: 4,
    price: 1400,
    imageUrl: genesisG80,
  },
  {
    id: "bmw-5-series",
    name: "BMW 5-Series",
    description: "2025 Model – Majestic Class",
    class: "Majestic",
    passengers: 4,
    luggage: 4,
    price: 1520,
    imageUrl: bmw5Series,
  },
  {
    id: "mercedes-e200",
    name: "Mercedes E200",
    description: "2025 Model – Majestic Class",
    class: "Majestic",
    passengers: 4,
    luggage: 4,
    price: 1600,
    imageUrl: mercedesE200,
  },
  {
    id: "range-rover-vogue",
    name: "Range Rover Vogue",
    description: "2025 Model – Elite Class",
    class: "Elite",
    passengers: 4,
    luggage: 4,
    price: 2200,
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

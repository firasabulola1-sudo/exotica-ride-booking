import { Car } from "@/contexts/BookingContext";

export const carsData: Car[] = [
  {
    id: "diamond",
    name: "Diamond",
    description: "Lexus ES or similar",
    passengers: 4,
    luggage: 4,
    price: 234,
    originalPrice: 260,
    imageUrl: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&h=600&fit=crop",
  },
  {
    id: "majestic",
    name: "Majestic",
    description: "BMW 5 Series or equivalent",
    passengers: 4,
    luggage: 4,
    price: 270,
    originalPrice: 300,
    imageUrl: "https://images.unsplash.com/photo-1555652736-62bbe9938e78?w=800&h=600&fit=crop",
  },
  {
    id: "elite",
    name: "Elite",
    description: "Mercedes S Class or similar",
    passengers: 4,
    luggage: 4,
    price: 142,
    originalPrice: 150,
    imageUrl: "https://images.unsplash.com/photo-1563720223809-4d07c5825f7f?w=800&h=600&fit=crop",
  },
];

import { carsData } from "@/data/carsData";
import CarCard from "./CarCard";

export default function CarList() {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold mb-8">Choose the car that's right for you</h2>
      {carsData.map((car) => (
        <CarCard key={car.id} car={car} />
      ))}
    </div>
  );
}

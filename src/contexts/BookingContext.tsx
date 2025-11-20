import { createContext, useContext, useState, ReactNode } from "react";

interface Car {
  id: string;
  name: string;
  description: string;
  class: "Gold" | "Majestic" | "Elite";
  passengers: number;
  luggage: number;
  price: number;
  imageUrl: string;
}

interface BookingState {
  pickupLocation: string;
  dropoffLocation: string;
  date: string;
  time: string;
  selectedCar: Car | null;
}

interface BookingContextType {
  booking: BookingState;
  setSearchDetails: (details: {
    pickupLocation: string;
    dropoffLocation: string;
    date: string;
    time: string;
  }) => void;
  setSelectedCar: (car: Car) => void;
}

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [booking, setBooking] = useState<BookingState>({
    pickupLocation: "",
    dropoffLocation: "",
    date: "",
    time: "",
    selectedCar: null,
  });

  const setSearchDetails = (details: {
    pickupLocation: string;
    dropoffLocation: string;
    date: string;
    time: string;
  }) => {
    setBooking((prev) => ({ ...prev, ...details }));
  };

  const setSelectedCar = (car: Car) => {
    setBooking((prev) => ({ ...prev, selectedCar: car }));
  };

  return (
    <BookingContext.Provider value={{ booking, setSearchDetails, setSelectedCar }}>
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const context = useContext(BookingContext);
  if (context === undefined) {
    throw new Error("useBooking must be used within a BookingProvider");
  }
  return context;
}

export type { Car };

import MainLayout from "@/components/layout/MainLayout";
import SearchSummaryBar from "@/components/cars/SearchSummaryBar";
import CarList from "@/components/cars/CarList";

export default function CarSelection() {
  return (
    <MainLayout>
      <div className="pt-24 pb-20">
        <div className="container mx-auto px-6">
          <SearchSummaryBar />
          <CarList />
        </div>
      </div>
    </MainLayout>
  );
}

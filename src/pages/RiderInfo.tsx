import MainLayout from "@/components/layout/MainLayout";
import RiderForm from "@/components/rider/RiderForm";
import TripSummaryCard from "@/components/rider/TripSummaryCard";

export default function RiderInfo() {
  return (
    <MainLayout>
      <div className="pt-24 pb-20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <RiderForm />
            </div>
            <div className="lg:col-span-1">
              <TripSummaryCard />
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

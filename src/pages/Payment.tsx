import MainLayout from "@/components/layout/MainLayout";
import PaymentForm from "@/components/payment/PaymentForm";
import TripSummaryCard from "@/components/rider/TripSummaryCard";

export default function Payment() {
  return (
    <MainLayout>
      <div className="pt-24 pb-20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <PaymentForm />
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

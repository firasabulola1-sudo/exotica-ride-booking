import MainLayout from "@/components/layout/MainLayout";
import HeroSection from "@/components/home/HeroSection";
import TripSearchPanel from "@/components/home/TripSearchPanel";

const Index = () => {
  return (
    <MainLayout>
      <HeroSection />
      <TripSearchPanel />
    </MainLayout>
  );
};

export default Index;

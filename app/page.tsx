import PointsMap from "@/components/examples/PointsMap";
import PathMap from "@/components/examples/PathMap";
import CustomIconsMap from "@/components/examples/CustomIconsMap";
import LiveVehicleMap from "@/components/examples/LiveVehicleMap";

export default function Home() {
  return (
    <main className="space-y-10 p-6">
      <PointsMap />
      <PathMap />
      <CustomIconsMap />
      <LiveVehicleMap />
    </main>
  );
}
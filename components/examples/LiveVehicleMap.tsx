"use client";

import GoogleMap from "../GoogleMap";
import { locations, mapCenter } from "../mapData";

export default function LiveVehicleMap() {
  return (
    <section>
      <h2 className="mb-3 text-xl font-semibold">
        4. Moving vehicle / live path
      </h2>

      <GoogleMap
        center={mapCenter}
        zoom={17}
        onMapReady={(map) => {
          let index = 0;
          const livePath: google.maps.LatLngLiteral[] = [locations[0]];

          const img = document.createElement("img");

          img.src = "https://maps.google.com/mapfiles/kml/shapes/cabs.png";

          img.style.width = "40px";
          img.style.height = "40px";

          const vehicleMarker = new google.maps.marker.AdvancedMarkerElement({
            map,
            position: locations[0],
            content: img,
          });

          const polyline = new google.maps.Polyline({
            path: livePath,
            map,
            strokeWeight: 4,
          });

          const timer = setInterval(() => {
            index++;

            if (index >= locations.length) {
              clearInterval(timer);
              return;
            }

            const nextPosition = locations[index];

            livePath.push(nextPosition);
            vehicleMarker.position = nextPosition;
            polyline.setPath(livePath);
            map.panTo(nextPosition);
          }, 1500);
          return () => {
            clearInterval(timer);
            vehicleMarker.map = null;
            polyline.setMap(null);
          };
        }}
      />
    </section>
  );
}

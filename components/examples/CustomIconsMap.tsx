"use client";

import GoogleMap from "../GoogleMap";
import { locations, mapCenter } from "../mapData";

export default function CustomIconsMap() {
  return (
    <section>
      <h2 className="mb-3 text-xl font-semibold">3. Custom icons</h2>

      <GoogleMap
        center={mapCenter}
        zoom={17}
        onMapReady={(map) => {
          locations.forEach((position, index) => {
            const img = document.createElement("img");

          img.src = "https://cdn-icons-png.flaticon.com/512/744/744465.png";

          img.style.width = "40px";
          img.style.height = "40px";
          

            new google.maps.marker.AdvancedMarkerElement({
              map,
              position,
              content: img,
              title: `Point ${index + 1}`,
            });
          });
        }}
      />
    </section>
  );
}
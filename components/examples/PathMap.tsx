"use client";

import GoogleMap from "../GoogleMap";
import { locations, mapCenter } from "../mapData";

export default function PathMap() {
  return (
    <section>
      <h2 className="mb-3 text-xl font-semibold">2. Path between points</h2>

      <GoogleMap
        center={mapCenter}
        zoom={17}
        onMapReady={(map) => {
          locations.forEach((position) => {
            new google.maps.marker.AdvancedMarkerElement({ position, map });
          });

          new google.maps.Polyline({
            path: locations,
            map,
            strokeWeight: 4,
            strokeOpacity: 1,
          });
        }}
      />
    </section>
  );
}
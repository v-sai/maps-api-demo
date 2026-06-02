"use client";

import GoogleMap from "../GoogleMap";
import { locations, mapCenter } from "../mapData";

export default function PointsMap() {
  return (
    <section>
      <h2 className="mb-3 text-xl font-semibold">1. Plot points</h2>

      <GoogleMap
        center={mapCenter}
        zoom={17}
        onMapReady={(map) => {
          locations.forEach((position) => {
            new google.maps.marker.AdvancedMarkerElement({
              position,
              map,
            });
          });
        }}
      />
    </section>
  );
}
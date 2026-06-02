"use client";

import { setOptions, importLibrary } from "@googlemaps/js-api-loader";
import { useEffect, useRef } from "react";

type GoogleMapProps = {
  center: google.maps.LatLngLiteral;
  zoom?: number;
  onMapReady?: (map: google.maps.Map) => void | (() => void);
};

export default function GoogleMap({
  center,
  zoom = 15,
  onMapReady,
}: GoogleMapProps) {
  const divRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cleanup: void | (() => void);

    async function loadMap() {
      setOptions({
        key: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY!,
        v: "weekly",
      });

      const { Map } = await importLibrary("maps");
      await importLibrary("marker"); // important

      const map = new Map(divRef.current!, {
        center,
        zoom,
        mapId: "DEMO_MAP_ID",
      });

      cleanup = onMapReady?.(map);
    }

    loadMap();

    return () => {
      cleanup?.();
    };
  }, [center, zoom, onMapReady]);

  return <div ref={divRef} className="h-[400px] w-full rounded-xl border" />;
}
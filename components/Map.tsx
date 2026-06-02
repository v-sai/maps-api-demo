"use client";
import { useEffect, useRef } from "react";

export default function Map({ apiKey }: { apiKey: string }) {
  const mapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const script = document.createElement("script");
    script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}`;
    script.async = true;
    script.onload = () => {
      new google.maps.Map(mapRef.current!, {
        center: { lat: 17.430778, lng: 78.332452 },
        zoom: 21,
      });
    };
    document.head.appendChild(script);
  }, [apiKey]);

  return <div ref={mapRef} style={{ width: "100%", height: "60vh" }} />;
}
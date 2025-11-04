import React, { useEffect, useRef } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';

const Map = () => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);

  useEffect(() => {
    if (!mapContainer.current) return;

    // Initialize map centered on Nasser Road, Kampala, Uganda
    mapboxgl.accessToken = 'pk.eyJ1IjoibG92YWJsZSIsImEiOiJjbTdsZDU1MjEwNmljMnBzZHNsMW1zNXB0In0.8a5q-EHiXUB4-aLwZMTQKw';
    
    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/streets-v12',
      center: [32.5825, 0.3136], // Nasser Road, Kampala coordinates
      zoom: 15,
      pitch: 45,
    });

    // Add navigation controls
    map.current.addControl(
      new mapboxgl.NavigationControl({
        visualizePitch: true,
      }),
      'top-right'
    );

    // Add a marker for the location
    new mapboxgl.Marker({ color: '#1e293b' })
      .setLngLat([32.5825, 0.3136])
      .setPopup(
        new mapboxgl.Popup({ offset: 25 })
          .setHTML('<div class="text-center p-2"><strong>HomeLand Funeral Management</strong><br/>Nasser Road, Kampala</div>')
      )
      .addTo(map.current);

    // Cleanup
    return () => {
      map.current?.remove();
    };
  }, []);

  return (
    <div className="relative w-full aspect-video rounded-lg overflow-hidden shadow-lg">
      <div ref={mapContainer} className="absolute inset-0" />
    </div>
  );
};

export default Map;

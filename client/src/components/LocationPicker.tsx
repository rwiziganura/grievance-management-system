import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet'
import { useState } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

// Fix for default markers in react-leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
})

interface LocationPickerProps {
  setLocation: (location: { lat: number; lng: number } | null) => void
  initialLocation?: { lat: number; lng: number }
}

export function LocationPicker({ setLocation, initialLocation }: LocationPickerProps) {
  const [position, setPosition] = useState<L.LatLng | null>(
    initialLocation ? new L.LatLng(initialLocation.lat, initialLocation.lng) : null
  )

  const LocationMarker = () => {
    useMapEvents({
      click(e) {
        setPosition(e.latlng)
        setLocation({ lat: e.latlng.lat, lng: e.latlng.lng })
      }
    })

    return position === null ? null : <Marker position={position} />
  }

  return (
    <div className="space-y-2">
      <label className="text-sm font-medium">Select Location on Map</label>
      <div className="border rounded-lg overflow-hidden">
        <MapContainer 
          center={initialLocation || [-1.9441, 30.0619] as [number, number]} // Kigali coordinates
          zoom={13} 
          style={{ height: "300px", width: "100%" }}
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          />
          <LocationMarker />
        </MapContainer>
      </div>
      {position && (
        <div className="text-sm text-muted-foreground">
          Selected: {position.lat.toFixed(6)}, {position.lng.toFixed(6)}
        </div>
      )}
    </div>
  )
}

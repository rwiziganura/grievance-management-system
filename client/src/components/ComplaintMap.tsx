import { MapContainer, TileLayer, Marker } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

// Fix for default markers in react-leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
})

interface ComplaintMapProps {
  latitude?: number
  longitude?: number
  height?: string
}

export function ComplaintMap({ latitude, longitude, height = "300px" }: ComplaintMapProps) {
  if (!latitude || !longitude) {
    return (
      <div className="border rounded-lg bg-muted/30 flex items-center justify-center" style={{ height }}>
        <p className="text-muted-foreground">No location data available</p>
      </div>
    )
  }

  return (
    <div className="border rounded-lg overflow-hidden">
      <MapContainer 
        center={[latitude, longitude] as [number, number]} 
        zoom={15} 
        style={{ height, width: "100%" }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
        <Marker position={[latitude, longitude] as [number, number]} />
      </MapContainer>
    </div>
  )
}

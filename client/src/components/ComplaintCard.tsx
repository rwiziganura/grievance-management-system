import { Link } from 'react-router-dom'
import { Calendar, MapPin, Tag } from 'lucide-react'
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { StatusBadge } from './StatusBadge'
import type { Complaint } from '@/services/api'

interface ComplaintCardProps {
  complaint: Complaint
}

export function ComplaintCard({ complaint }: ComplaintCardProps) {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-muted-foreground">
              {complaint.tracking_id}
            </p>
            <h3 className="text-lg font-semibold text-foreground mt-1">
              {complaint.category}
            </h3>
          </div>
          <StatusBadge status={complaint.status} />
        </div>
      </CardHeader>
      <CardContent className="pb-3">
        {complaint.image && (
          <div className="mb-4">
            <img 
              src={`http://localhost:5000/uploads/${complaint.image}`}
              alt="Complaint image"
              className="w-full h-48 object-cover rounded-lg border"
            />
          </div>
        )}
        <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
          {complaint.description}
        </p>
        <div className="flex flex-col gap-2 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4" />
            <span className="truncate">{complaint.location}</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            <span>{new Date(complaint.createdAt).toLocaleDateString()}</span>
          </div>
          <div className="flex items-center gap-2">
            <Tag className="h-4 w-4" />
            <span>{complaint.category}</span>
          </div>
        </div>
      </CardContent>
      <CardFooter className="pt-3 border-t border-border">
        <Button asChild variant="outline" className="w-full">
          <Link to={`/complaints/${complaint.id}`}>View Details</Link>
        </Button>
      </CardFooter>
    </Card>
  )
}

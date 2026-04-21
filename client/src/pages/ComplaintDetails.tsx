import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, MapPin, Phone, User, Calendar, Loader2, CheckCircle, Clock, FileText } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { StatusBadge } from '@/components/StatusBadge'
import { ComplaintMap } from '@/components/ComplaintMap'
import { api, type Complaint } from '@/services/api'

export function ComplaintDetails() {
  const { id } = useParams<{ id: string }>()
  const [complaint, setComplaint] = useState<Complaint | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchComplaint = async () => {
      if (!id) return
      try {
        const data = await api.getComplaintById(id)
        setComplaint(data || null)
      } catch (error) {
        console.error('Error fetching complaint:', error)
      } finally {
        setIsLoading(false)
      }
    }
    fetchComplaint()
  }, [id])

  if (isLoading) {
    return (
      <main className="py-12 bg-background min-h-[calc(100vh-4rem)]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        </div>
      </main>
    )
  }

  if (!complaint) {
    return (
      <main className="py-12 bg-background min-h-[calc(100vh-4rem)]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Card>
            <CardContent className="py-12 text-center">
              <FileText className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
              <h2 className="text-xl font-semibold text-foreground mb-2">
                Complaint Not Found
              </h2>
              <p className="text-muted-foreground mb-6">
                The complaint you are looking for does not exist.
              </p>
              <Button asChild>
                <Link to="/dashboard">Back to Dashboard</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>
    )
  }

  const getTimelineIcon = (status: string) => {
    switch (status) {
      case 'Submitted':
        return FileText
      case 'Assigned':
        return User
      case 'In Progress':
        return Clock
      case 'Resolved':
        return CheckCircle
      default:
        return FileText
    }
  }

  const getTimelineColor = (status: string, index: number, totalItems: number) => {
    if (status === 'Resolved') return 'bg-status-resolved text-status-resolved-foreground'
    if (index === totalItems - 1) return 'bg-status-progress text-status-progress-foreground'
    return 'bg-muted text-muted-foreground'
  }

  return (
    <main className="py-12 bg-background min-h-[calc(100vh-4rem)]">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Button asChild variant="ghost" className="mb-6">
          <Link to="/dashboard">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Link>
        </Button>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Header */}
            <Card>
              <CardHeader>
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">
                      {complaint.trackingId}
                    </p>
                    <CardTitle className="text-2xl">{complaint.category}</CardTitle>
                  </div>
                  <StatusBadge status={complaint.status} />
                </div>
              </CardHeader>
            </Card>

            {/* Image */}
            {complaint.image && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Attached Image</CardTitle>
                </CardHeader>
                <CardContent>
                  <img
                    src={`http://localhost:5000/uploads/${complaint.image}`}
                    alt="Complaint"
                    className="w-full rounded-lg object-cover max-h-80"
                    crossOrigin="anonymous"
                  />
                </CardContent>
              </Card>
            )}

            {/* Description */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Description</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  {complaint.description}
                </p>
              </CardContent>
            </Card>

            {/* Location */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <MapPin className="h-5 w-5" />
                  Location
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">{complaint.location}</p>
                <ComplaintMap 
                  latitude={complaint.latitude} 
                  longitude={complaint.longitude}
                  height="400px"
                />
              </CardContent>
            </Card>

            {/* Timeline */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Status Timeline</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="relative">
                  {complaint.timeline.map((item, index) => {
                    const Icon = getTimelineIcon(item.status)
                    const isLast = index === complaint.timeline.length - 1
                    return (
                      <div key={index} className="flex gap-4 pb-6 last:pb-0">
                        <div className="flex flex-col items-center">
                          <div
                            className={`flex h-10 w-10 items-center justify-center rounded-full ${getTimelineColor(
                              item.status,
                              index,
                              complaint.timeline.length
                            )}`}
                          >
                            <Icon className="h-5 w-5" />
                          </div>
                          {!isLast && (
                            <div className="w-0.5 flex-1 bg-border mt-2" />
                          )}
                        </div>
                        <div className="flex-1 pt-1">
                          <h4 className="font-semibold text-foreground">
                            {item.status}
                          </h4>
                          <p className="text-sm text-muted-foreground mt-1">
                            {item.description}
                          </p>
                          <p className="text-xs text-muted-foreground mt-2">
                            {new Date(item.date).toLocaleDateString('en-US', {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric',
                            })}
                          </p>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact Info */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                    <User className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Name</p>
                    <p className="font-medium text-foreground">
                      {complaint.citizenName}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                    <Phone className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Phone</p>
                    <p className="font-medium text-foreground">{complaint.phone}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Dates */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Timeline</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary">
                    <Calendar className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Submitted</p>
                    <p className="font-medium text-foreground">
                      {new Date(complaint.createdAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary">
                    <Clock className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Last Updated</p>
                    <p className="font-medium text-foreground">
                      {new Date(complaint.updatedAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </main>
  )
}

import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Upload, MapPin, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { api } from '@/services/api'
import { LocationPicker } from '@/components/LocationPicker'

const categories = ['Roads', 'Water', 'Electricity', 'Sanitation', 'Corruption'] as const

export function SubmitComplaint() {
  const navigate = useNavigate()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [trackingId, setTrackingId] = useState('')
  const [selectedImage, setSelectedImage] = useState<File | null>(null)
  const [selectedLocation, setSelectedLocation] = useState<{ lat: number; lng: number } | null>(null)
  const [formData, setFormData] = useState({
    citizenName: '',
    phone: '',
    category: '' as typeof categories[number] | '',
    description: '',
    location: '',
  })
  const [imagePreview, setImagePreview] = useState<string | null>(null)

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreview(reader.result as string)
      }
      reader.readAsDataURL(file)
      setSelectedImage(file)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.category) return
    setIsSubmitting(true)
    try {
      const result = await api.submitComplaintWithImage({
        citizenName: formData.citizenName,
        phone: formData.phone,
        category: formData.category as typeof categories[number],
        description: formData.description,
        location: formData.location,
        latitude: selectedLocation?.lat,
        longitude: selectedLocation?.lng,
      }, selectedImage)
      setTrackingId(result.trackingId)
      setIsSuccess(true)
    } catch (error) {
      console.error('Error submitting complaint:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isSuccess) {
    return (
      <main className="py-12 bg-background min-h-[calc(100vh-4rem)]">
        <div className="mx-auto max-w-lg px-4 sm:px-6 lg:px-8">
          <Card className="text-center">
            <CardContent className="pt-12 pb-8">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-status-resolved/20 mb-6">
                <CheckCircle className="h-8 w-8 text-status-resolved" />
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-2">
                Complaint Submitted Successfully!
              </h2>
              <p className="text-muted-foreground mb-6">
                Your complaint has been registered. Please save your tracking ID.
              </p>
              <div className="bg-secondary rounded-lg p-4 mb-6">
                <p className="text-sm text-muted-foreground mb-1">Tracking ID</p>
                <p className="text-2xl font-bold text-primary">{trackingId}</p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button onClick={() => navigate('/dashboard')} className="flex-1">
                  View Dashboard
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    setIsSuccess(false)
                    setFormData({
                      citizenName: '',
                      phone: '',
                      category: '',
                      description: '',
                      location: '',
                    })
                    setImagePreview(null)
                  }}
                  className="flex-1"
                >
                  Submit Another
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    )
  }

  return (
    <main className="py-12 bg-background min-h-[calc(100vh-4rem)]">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-foreground">Submit a Complaint</h1>
          <p className="mt-2 text-muted-foreground">
            Fill in the details below to register your complaint
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Complaint Details</CardTitle>
            <CardDescription>
              Please provide accurate information to help us address your issue quickly
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    placeholder="Enter your full name"
                    value={formData.citizenName}
                    onChange={(e) =>
                      setFormData({ ...formData, citizenName: e.target.value })
                    }
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+91 XXXXX XXXXX"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <Select
                  value={formData.category}
                  onValueChange={(value) =>
                    setFormData({ ...formData, category: value as typeof categories[number] })
                  }
                  required
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="image">Upload Image (Optional)</Label>
                <div className="flex items-center space-x-4">
                  <Input
                    id="image"
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="flex-1"
                  />
                  {imagePreview && (
                    <div className="mt-2">
                      <img 
                        src={imagePreview} 
                        alt="Preview" 
                        className="h-20 w-20 object-cover rounded-lg border"
                      />
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Describe your complaint in detail..."
                  rows={4}
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="location"
                    className="pl-10"
                    placeholder="Enter the location of the issue"
                    value={formData.location}
                    onChange={(e) =>
                      setFormData({ ...formData, location: e.target.value })
                    }
                    required
                  />
                </div>
              </div>

              {/* Map Location Picker */}
              <LocationPicker setLocation={setSelectedLocation} />

              {/* Image Upload */}
              <div className="space-y-2">
                <Label>Upload Image (Optional)</Label>
                <div className="relative">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                  <div className="rounded-lg border border-dashed border-border bg-secondary/30 p-8 text-center hover:bg-secondary/50 transition-colors">
                    {imagePreview ? (
                      <div className="space-y-2">
                        <img
                          src={imagePreview}
                          alt="Preview"
                          className="mx-auto max-h-40 rounded-lg object-cover"
                        />
                        <p className="text-sm text-muted-foreground">
                          Click to change image
                        </p>
                      </div>
                    ) : (
                      <>
                        <Upload className="mx-auto h-8 w-8 text-muted-foreground mb-2" />
                        <p className="text-sm text-muted-foreground">
                          Click or drag to upload an image
                        </p>
                      </>
                    )}
                  </div>
                </div>
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Submitting...' : 'Submit Complaint'}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}

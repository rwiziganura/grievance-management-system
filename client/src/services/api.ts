// Mock data for the grievance system
export interface Complaint {
  id: string
  tracking_id: string
  citizenName: string
  phone: string
  category: 'Roads' | 'Water' | 'Electricity' | 'Sanitation' | 'Corruption'
  description: string
  location: string
  status: 'Pending' | 'In Progress' | 'Resolved'
  imageUrl?: string
  createdAt: string
  updatedAt: string
  timeline: {
    status: string
    date: string
    description: string
  }[]
}

// Mock complaints data
const mockComplaints: Complaint[] = [
  {
    id: '1',
    tracking_id: 'GRV-2024-001',
    citizenName: 'Rahul Sharma',
    phone: '+91 98765 43210',
    category: 'Roads',
    description: 'Large pothole on MG Road near Central Mall causing accidents. Multiple vehicles have been damaged. Urgent repair needed.',
    location: 'MG Road, Near Central Mall, Sector 17',
    status: 'In Progress',
    imageUrl: 'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?w=400',
    createdAt: '2024-01-15T10:30:00Z',
    updatedAt: '2024-01-18T14:20:00Z',
    timeline: [
      { status: 'Submitted', date: '2024-01-15', description: 'Complaint registered successfully' },
      { status: 'Assigned', date: '2024-01-16', description: 'Assigned to Roads Department' },
      { status: 'In Progress', date: '2024-01-18', description: 'Work order issued, repair scheduled' },
    ],
  },
  {
    id: '2',
    tracking_id: 'GRV-2024-002',
    citizenName: 'Priya Patel',
    phone: '+91 87654 32109',
    category: 'Water',
    description: 'No water supply for the past 3 days in our residential area. Over 50 families affected.',
    location: 'Green Valley Apartments, Block C, Andheri East',
    status: 'Resolved',
    createdAt: '2024-01-10T08:15:00Z',
    updatedAt: '2024-01-14T16:45:00Z',
    timeline: [
      { status: 'Submitted', date: '2024-01-10', description: 'Complaint registered successfully' },
      { status: 'Assigned', date: '2024-01-10', description: 'Assigned to Water Department' },
      { status: 'In Progress', date: '2024-01-11', description: 'Inspection team dispatched' },
      { status: 'Resolved', date: '2024-01-14', description: 'Pipeline repaired, water supply restored' },
    ],
  },
  {
    id: '3',
    tracking_id: 'GRV-2024-003',
    citizenName: 'Amit Kumar',
    phone: '+91 76543 21098',
    category: 'Electricity',
    description: 'Street lights not working in the entire colony for over a week. Safety concern for residents.',
    location: 'Sunrise Colony, Main Road, Bandra West',
    status: 'Pending',
    createdAt: '2024-01-20T19:00:00Z',
    updatedAt: '2024-01-20T19:00:00Z',
    timeline: [
      { status: 'Submitted', date: '2024-01-20', description: 'Complaint registered successfully' },
    ],
  },
  {
    id: '4',
    tracking_id: 'GRV-2024-004',
    citizenName: 'Sneha Reddy',
    phone: '+91 65432 10987',
    category: 'Sanitation',
    description: 'Garbage not collected for a week. Foul smell and health hazard for nearby residents.',
    location: 'Market Street, Near Fish Market, Colaba',
    status: 'In Progress',
    imageUrl: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=400',
    createdAt: '2024-01-18T07:30:00Z',
    updatedAt: '2024-01-19T11:00:00Z',
    timeline: [
      { status: 'Submitted', date: '2024-01-18', description: 'Complaint registered successfully' },
      { status: 'Assigned', date: '2024-01-18', description: 'Assigned to Sanitation Department' },
      { status: 'In Progress', date: '2024-01-19', description: 'Cleanup crew scheduled for tomorrow' },
    ],
  },
  {
    id: '5',
    tracking_id: 'GRV-2024-005',
    citizenName: 'Vikram Singh',
    phone: '+91 54321 09876',
    category: 'Corruption',
    description: 'Officials demanding extra payment for property registration despite paying all official fees.',
    location: 'Sub-Registrar Office, Connaught Place',
    status: 'Pending',
    createdAt: '2024-01-21T14:00:00Z',
    updatedAt: '2024-01-21T14:00:00Z',
    timeline: [
      { status: 'Submitted', date: '2024-01-21', description: 'Complaint registered successfully' },
    ],
  },
]

// API functions (mock implementations)
export const api = {
  // Get all complaints
  getComplaints: async (): Promise<Complaint[]> => {
    return new Promise((resolve) => {
      setTimeout(() => resolve([...mockComplaints]), 300)
    })
  },

  // Get complaint by ID
  getComplaintById: async (id: string): Promise<Complaint | undefined> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const complaint = mockComplaints.find((c) => c.id === id)
        resolve(complaint)
      }, 200)
    })
  },

  // Get complaint by tracking ID
  getComplaintByTrackingId: async (trackingId: string): Promise<Complaint | undefined> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const complaint = mockComplaints.find((c) => c.tracking_id === trackingId)
        resolve(complaint)
      }, 200)
    })
  },

  // Submit new complaint
  submitComplaint: async (data: Omit<Complaint, 'id' | 'tracking_id' | 'status' | 'createdAt' | 'updatedAt' | 'timeline'>): Promise<Complaint> => {
    return new Promise((resolve) => {
      const newComplaint: Complaint = {
        ...data,
        id: String(mockComplaints.length + 1),
        tracking_id: `GRV-2024-${String(mockComplaints.length + 1).padStart(3, '0')}`,
        status: 'Pending',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        timeline: [
          {
            status: 'Submitted',
            date: new Date().toISOString().split('T')[0],
            description: 'Complaint registered successfully',
          },
        ],
      }
      mockComplaints.push(newComplaint)
      setTimeout(() => resolve(newComplaint), 500)
    })
  },

  // Submit new complaint with image upload (real API)
  submitComplaintWithImage: async (formData: any, imageFile: File): Promise<any> => {
    const formDataToSend = new FormData()
    formDataToSend.append('name', formData.citizenName)
    formDataToSend.append('phone', formData.phone)
    formDataToSend.append('category', formData.category)
    formDataToSend.append('description', formData.description)
    if (imageFile) {
      formDataToSend.append('image', imageFile)
    }
    if (formData.latitude) {
      formDataToSend.append('latitude', formData.latitude.toString())
    }
    if (formData.longitude) {
      formDataToSend.append('longitude', formData.longitude.toString())
    }

    try {
      const response = await fetch('http://localhost:5000/api/complaints', {
        method: 'POST',
        body: formDataToSend,
      })

      if (!response.ok) {
        throw new Error('Failed to submit complaint')
      }

      const result = await response.json()
      return result
    } catch (error) {
      console.error('Error submitting complaint:', error)
      throw error
    }
  },

  // Update complaint status (admin)
  updateComplaintStatus: async (id: string, status: Complaint['status']): Promise<Complaint | undefined> => {
    return new Promise((resolve) => {
      const complaint = mockComplaints.find((c) => c.id === id)
      if (complaint) {
        complaint.status = status
        complaint.updatedAt = new Date().toISOString()
        complaint.timeline.push({
          status,
          date: new Date().toISOString().split('T')[0],
          description: `Status updated to ${status}`,
        })
      }
      setTimeout(() => resolve(complaint), 300)
    })
  },

  // Get dashboard stats
  // Get dashboard stats
  getDashboardStats: async () => {
    return new Promise((resolve) => {
      const stats = {
        total: mockComplaints.length,
        pending: mockComplaints.filter((c) => c.status === 'Pending').length,
        inProgress: mockComplaints.filter((c) => c.status === 'In Progress').length,
        resolved: mockComplaints.filter((c) => c.status === 'Resolved').length,
      }
      setTimeout(() => resolve(stats), 200)
    })
  },

  // Get user-specific complaints
  getUserComplaints: async (userEmail: string): Promise<Complaint[]> => {
    return new Promise((resolve) => {
      // For demo purposes, we'll simulate user filtering
      // In real app, this would be filtered by email on the backend
      const userComplaints = userEmail === 'user@gmail.com' 
        ? mockComplaints.slice(0, 2) // User sees first 2 complaints
        : mockComplaints // Admin sees all
      setTimeout(() => resolve(userComplaints), 300)
    })
  },

  // Get user-specific dashboard stats
  getUserDashboardStats: async (userEmail: string): Promise<any> => {
    return new Promise((resolve) => {
      const userComplaints = userEmail === 'user@gmail.com' 
        ? mockComplaints.slice(0, 2)
        : mockComplaints
      
      const stats = {
        total: userComplaints.length,
        pending: userComplaints.filter((c) => c.status === 'Pending').length,
        inProgress: userComplaints.filter((c) => c.status === 'In Progress').length,
        resolved: userComplaints.filter((c) => c.status === 'Resolved').length,
      }
      setTimeout(() => resolve(stats), 200)
    })
  },

  // Get analytics data for charts
  getAnalyticsData: async (userEmail?: string): Promise<any> => {
    return new Promise((resolve) => {
      const complaints = userEmail === 'user@gmail.com' 
        ? mockComplaints.slice(0, 2)
        : mockComplaints

      // Status distribution
      const statusData = {
        pending: complaints.filter((c) => c.status === 'Pending').length,
        inProgress: complaints.filter((c) => c.status === 'In Progress').length,
        resolved: complaints.filter((c) => c.status === 'Resolved').length,
      }

      // Category distribution
      const categoryData: { [key: string]: number } = {}
      complaints.forEach((c) => {
        categoryData[c.category] = (categoryData[c.category] || 0) + 1
      })

      // Timeline data (complaints over time)
      const timelineData: { [key: string]: number } = {}
      complaints.forEach((c) => {
        const date = new Date(c.createdAt).toLocaleDateString()
        timelineData[date] = (timelineData[date] || 0) + 1
      })

      const timelineChartData = Object.entries(timelineData)
        .map(([date, count]) => ({ date, count }))
        .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
        .slice(-7) // Last 7 days

      resolve({
        statusData,
        categoryData,
        timelineData: timelineChartData
      })
    })
  },
}

import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { FileText, Clock, Loader2, CheckCircle, Eye, Filter } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { StatusBadge } from '@/components/StatusBadge'
import { CategoryBarChart } from '@/components/charts/CategoryBarChart'
import { TimelineChart } from '@/components/charts/TimelineChart'
import { api, type Complaint } from '@/services/api'

interface DashboardStats {
  total: number
  pending: number
  inProgress: number
  resolved: number
}

const categories = ['All', 'Roads', 'Water', 'Electricity', 'Sanitation', 'Corruption'] as const
const statuses = ['All', 'Pending', 'In Progress', 'Resolved'] as const

export function AdminDashboard() {
  const [complaints, setComplaints] = useState<Complaint[]>([])
  const [filteredComplaints, setFilteredComplaints] = useState<Complaint[]>([])
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [analyticsData, setAnalyticsData] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [categoryFilter, setCategoryFilter] = useState<string>('All')
  const [statusFilter, setStatusFilter] = useState<string>('All')

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [complaintsData, statsData, analytics] = await Promise.all([
          api.getComplaints(),
          api.getDashboardStats(),
          api.getAnalyticsData(),
        ])
        setComplaints(complaintsData)
        setFilteredComplaints(complaintsData)
        setStats(statsData as DashboardStats)
        setAnalyticsData(analytics)
      } catch (error) {
        console.error('Error fetching data:', error)
      } finally {
        setIsLoading(false)
      }
    }
    fetchData()
  }, [])

  useEffect(() => {
    let filtered = [...complaints]
    if (categoryFilter !== 'All') {
      filtered = filtered.filter((c) => c.category === categoryFilter)
    }
    if (statusFilter !== 'All') {
      filtered = filtered.filter((c) => c.status === statusFilter)
    }
    setFilteredComplaints(filtered)
  }, [categoryFilter, statusFilter, complaints])

  const handleStatusChange = async (id: string, newStatus: Complaint['status']) => {
    await api.updateComplaintStatus(id, newStatus)
    const updatedComplaints = complaints.map((c) =>
      c.id === id ? { ...c, status: newStatus } : c
    )
    setComplaints(updatedComplaints)
    
    // Update stats
    const newStats = {
      total: updatedComplaints.length,
      pending: updatedComplaints.filter((c) => c.status === 'Pending').length,
      inProgress: updatedComplaints.filter((c) => c.status === 'In Progress').length,
      resolved: updatedComplaints.filter((c) => c.status === 'Resolved').length,
    }
    setStats(newStats)
  }

  const statCards = [
    {
      title: 'Total Complaints',
      value: stats?.total ?? 0,
      icon: FileText,
      color: 'text-primary',
      bgColor: 'bg-primary/10',
    },
    {
      title: 'Pending',
      value: stats?.pending ?? 0,
      icon: Clock,
      color: 'text-status-pending-foreground',
      bgColor: 'bg-status-pending/20',
    },
    {
      title: 'In Progress',
      value: stats?.inProgress ?? 0,
      icon: Loader2,
      color: 'text-status-progress',
      bgColor: 'bg-status-progress/20',
    },
    {
      title: 'Resolved',
      value: stats?.resolved ?? 0,
      icon: CheckCircle,
      color: 'text-status-resolved',
      bgColor: 'bg-status-resolved/20',
    },
  ]

  if (isLoading) {
    return (
      <main className="py-12 bg-background min-h-[calc(100vh-4rem)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="py-12 bg-background min-h-[calc(100vh-4rem)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">Admin Dashboard</h1>
          <p className="mt-2 text-muted-foreground">
            Manage and resolve citizen complaints
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-8">
          {statCards.map((stat) => (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </CardTitle>
                <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                  <stat.icon className={`h-4 w-4 ${stat.color}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-foreground">{stat.value}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Filters */}
        <Card className="mb-6">
          <CardHeader>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <CardTitle className="flex items-center gap-2">
                <Filter className="h-5 w-5" />
                Filters
              </CardTitle>
              <div className="flex flex-col sm:flex-row gap-3">
                <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                  <SelectTrigger className="w-full sm:w-[180px]">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((cat) => (
                      <SelectItem key={cat} value={cat}>
                        {cat}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-full sm:w-[180px]">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    {statuses.map((status) => (
                      <SelectItem key={status} value={status}>
                        {status}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>
        </Card>

        {/* Analytics Charts */}
        {analyticsData && (
          <div className="grid gap-6 lg:grid-cols-2 mb-8">
            <Card>
              <CardHeader>
                <CardTitle>Complaints by Category</CardTitle>
              </CardHeader>
              <CardContent>
                <CategoryBarChart data={analyticsData.categoryData} />
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Complaints Trend</CardTitle>
              </CardHeader>
              <CardContent>
                <TimelineChart data={analyticsData.timelineData} />
              </CardContent>
            </Card>
          </div>
        )}

        {/* Complaints Table */}
        <Card>
          <CardHeader>
            <CardTitle>All Complaints</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Tracking ID</TableHead>
                    <TableHead>Citizen Name</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredComplaints.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                        No complaints found
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredComplaints.map((complaint) => (
                      <TableRow key={complaint.id}>
                        <TableCell className="font-medium">
                          {complaint.tracking_id}
                        </TableCell>
                        <TableCell>{complaint.citizenName}</TableCell>
                        <TableCell>{complaint.category}</TableCell>
                        <TableCell className="max-w-[200px] truncate">
                          {complaint.location}
                        </TableCell>
                        <TableCell>
                          <Select
                            value={complaint.status}
                            onValueChange={(value) =>
                              handleStatusChange(complaint.id, value as Complaint['status'])
                            }
                          >
                            <SelectTrigger className="w-[130px]">
                              <StatusBadge status={complaint.status} />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Pending">Pending</SelectItem>
                              <SelectItem value="In Progress">In Progress</SelectItem>
                              <SelectItem value="Resolved">Resolved</SelectItem>
                            </SelectContent>
                          </Select>
                        </TableCell>
                        <TableCell>
                          {new Date(complaint.createdAt).toLocaleDateString()}
                        </TableCell>
                        <TableCell className="text-right">
                          <Button asChild variant="ghost" size="sm">
                            <Link to={`/complaints/${complaint.id}`}>
                              <Eye className="h-4 w-4 mr-1" />
                              View
                            </Link>
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}

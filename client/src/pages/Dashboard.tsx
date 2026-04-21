import { useEffect, useState } from 'react'
import { FileText, Clock, Loader2, CheckCircle } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ComplaintCard } from '@/components/ComplaintCard'
import { StatusPieChart } from '@/components/charts/StatusPieChart'
import { CategoryBarChart } from '@/components/charts/CategoryBarChart'
import { api, type Complaint } from '@/services/api'
import { useAuth } from '@/contexts/AuthContext'

interface DashboardStats {
  total: number
  pending: number
  inProgress: number
  resolved: number
}

export function Dashboard() {
  const [complaints, setComplaints] = useState<Complaint[]>([])
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [analyticsData, setAnalyticsData] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(true)
  const { user } = useAuth()

  useEffect(() => {
    const fetchData = async () => {
      if (!user) return
      
      try {
        const [complaintsData, statsData, analytics] = await Promise.all([
          api.getUserComplaints(user.email),
          api.getUserDashboardStats(user.email),
          api.getAnalyticsData(user.email),
        ])
        setComplaints(complaintsData)
        setStats(statsData as DashboardStats)
        setAnalyticsData(analytics)
      } catch (error) {
        console.error('Error fetching data:', error)
      } finally {
        setIsLoading(false)
      }
    }
    fetchData()
  }, [user])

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
          <h1 className="text-3xl font-bold text-foreground">User Dashboard</h1>
          <p className="mt-2 text-muted-foreground">
            Track and manage your complaints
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

        {/* Analytics Charts */}
        {analyticsData && (
          <div className="grid gap-6 lg:grid-cols-2 mb-8">
            <Card>
              <CardHeader>
                <CardTitle>Complaint Status Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <StatusPieChart data={analyticsData.statusData} />
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Complaints by Category</CardTitle>
              </CardHeader>
              <CardContent>
                <CategoryBarChart data={analyticsData.categoryData} />
              </CardContent>
            </Card>
          </div>
        )}

        {/* Complaints List */}
        <div>
          <h2 className="text-xl font-semibold text-foreground mb-4">
            Your Complaints
          </h2>
          {complaints.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <FileText className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium text-foreground mb-2">
                  No complaints yet
                </h3>
                <p className="text-muted-foreground">
                  Submit your first complaint to get started
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {complaints.map((complaint) => (
                <ComplaintCard key={complaint.id} complaint={complaint} />
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  )
}

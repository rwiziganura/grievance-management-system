import { Link } from 'react-router-dom'
import { FileText, Search, CheckCircle, ArrowRight, Shield, Clock, Users, BarChart3 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { useAuth } from '@/contexts/AuthContext'

export function Home() {
  const { user, isAuthenticated } = useAuth()
  const steps = [
    {
      icon: FileText,
      title: 'Submit Complaint',
      description: 'Fill out the form with details about your civic issue',
    },
    {
      icon: Search,
      title: 'System Assignment',
      description: 'Your complaint is automatically assigned to the relevant department',
    },
    {
      icon: CheckCircle,
      title: 'Track Resolution',
      description: 'Monitor progress and receive updates until resolution',
    },
  ]

  const features = [
    {
      icon: Shield,
      title: 'Secure & Transparent',
      description: 'Your complaints are handled with complete transparency and data security',
    },
    {
      icon: Clock,
      title: 'Real-time Updates',
      description: 'Get instant notifications on the status of your complaints',
    },
    {
      icon: Users,
      title: 'Direct Communication',
      description: 'Connect directly with government officials handling your case',
    },
    {
      icon: BarChart3,
      title: 'Analytics Dashboard',
      description: 'View statistics and track performance metrics',
    },
  ]

  return (
    <main>
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-primary/5 to-background py-20 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl text-balance">
              Report Issues. Track Progress. Ensure Accountability.
            </h1>
            <p className="mt-6 text-lg text-muted-foreground text-pretty">
              A transparent system for citizens to report and track public service issues. 
              Your voice matters in building a better community.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              {isAuthenticated ? (
                <>
                  <Button asChild size="lg" className="w-full sm:w-auto">
                    <Link to={user?.role === 'admin' ? '/admin' : '/dashboard'}>
                      {user?.role === 'admin' ? 'Admin Dashboard' : 'My Dashboard'}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                  {user?.role === 'user' && (
                    <Button asChild variant="outline" size="lg" className="w-full sm:w-auto">
                      <Link to="/submit">Submit Complaint</Link>
                    </Button>
                  )}
                </>
              ) : (
                <>
                  <Button asChild size="lg" className="w-full sm:w-auto">
                    <Link to="/login">
                      Login to Get Started
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                  <Button asChild variant="outline" size="lg" className="w-full sm:w-auto">
                    <Link to="/login">Learn More</Link>
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground">How It Works</h2>
            <p className="mt-4 text-muted-foreground">
              Simple three-step process to get your issues resolved
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {steps.map((step, index) => (
              <div key={step.title} className="relative">
                <Card className="h-full">
                  <CardContent className="pt-8 pb-6 text-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 mb-6">
                      <step.icon className="h-7 w-7 text-primary" />
                    </div>
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold">
                      {index + 1}
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      {step.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {step.description}
                    </p>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-secondary/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground">Why Choose Us</h2>
            <p className="mt-4 text-muted-foreground">
              Built for transparency, accountability, and citizen empowerment
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <Card key={feature.title} className="bg-card">
                <CardContent className="pt-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 mb-4">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-primary-foreground mb-4">
            Ready to Make a Difference?
          </h2>
          <p className="text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
            Join thousands of citizens who are actively participating in improving public services.
          </p>
          <Button asChild size="lg" variant="secondary">
            <Link to="/submit">
              Submit Your First Complaint
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Shield className="h-6 w-6 text-primary" />
              <span className="font-semibold text-foreground">GrievancePortal</span>
            </div>
            <p className="text-sm text-muted-foreground">
              2024 Digital Public Grievance Redressal System. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </main>
  )
}

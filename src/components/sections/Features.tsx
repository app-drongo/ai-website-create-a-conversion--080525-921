import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  Zap, 
  Target, 
  Smartphone, 
  BarChart3, 
  TestTube, 
  Palette,
  Users,
  TrendingUp,
  Brain
} from "lucide-react"

export default function Features() {
  const features = [
    {
      icon: Brain,
      title: "AI-Powered Optimization",
      description: "Machine learning algorithms automatically optimize your pages for maximum conversions.",
      badge: "AI Technology"
    },
    {
      icon: TestTube,
      title: "Built-in A/B Testing",
      description: "Test multiple variations simultaneously to find your highest-converting design.",
      badge: "Testing"
    },
    {
      icon: Target,
      title: "Conversion Tracking",
      description: "Track every click, form submission, and conversion with pixel-perfect accuracy.",
      badge: "Analytics"
    },
    {
      icon: Zap,
      title: "Lightning-Fast Loading",
      description: "Optimized for speed with CDN delivery ensuring sub-second load times globally.",
      badge: "Performance"
    },
    {
      icon: BarChart3,
      title: "Real-Time Analytics",
      description: "Monitor visitor behavior and conversion metrics as they happen in real-time.",
      badge: "Insights"
    },
    {
      icon: Palette,
      title: "Drag & Drop Builder",
      description: "Create stunning landing pages without code using our intuitive visual editor.",
      badge: "Design"
    },
    {
      icon: Smartphone,
      title: "Mobile-First Design",
      description: "Every template is optimized for mobile conversions and responsive across all devices.",
      badge: "Mobile"
    },
    {
      icon: Users,
      title: "Audience Targeting",
      description: "Show personalized content based on traffic source, location, and user behavior.",
      badge: "Personalization"
    },
    {
      icon: TrendingUp,
      title: "Growth Analytics",
      description: "Advanced funnel analysis and cohort tracking to identify growth opportunities.",
      badge: "Growth"
    }
  ]

  return (
    <section className="py-24 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2">
            Conversion Features
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Everything You Need to
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Maximize Conversions
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Powerful conversion optimization tools designed specifically for digital marketers, 
            growth teams, and startup founders who demand results.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card 
                key={index} 
                className="group relative overflow-hidden border-border/50 hover:border-primary/20 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5"
              >
                {/* Background Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <CardHeader className="relative">
                  <div className="flex items-center gap-4 mb-2">
                    <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                      <Icon className="size-6 text-primary" />
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {feature.badge}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors duration-300">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                
                <CardContent className="relative">
                  <CardDescription className="text-base leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>

                {/* Hover Effect Border */}
                <div className="absolute inset-0 rounded-lg border border-transparent group-hover:border-primary/20 transition-colors duration-300" />
              </Card>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-4">
            Ready to boost your conversion rates?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors">
              Start Free 14-Day Trial
            </button>
            <button className="px-6 py-3 border border-border rounded-lg font-medium hover:bg-accent/10 transition-colors">
              Schedule Demo
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
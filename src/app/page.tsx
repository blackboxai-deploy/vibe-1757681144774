'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

export default function HomePage() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const features = [
    {
      title: 'Cinematic Quality',
      description: 'Professional-grade 4K videos with cinematic lighting and smooth camera movements',
      icon: '🎬',
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      title: 'AI-Powered Generation',
      description: 'Advanced AI models create stunning videos from detailed text descriptions',
      icon: '🤖',
      gradient: 'from-blue-500 to-purple-500'
    },
    {
      title: 'Custom Templates',
      description: 'Pre-built templates for product showcases, ebooks, apps, and marketing content',
      icon: '📱',
      gradient: 'from-green-500 to-blue-500'
    },
    {
      title: 'Real-time Preview',
      description: 'Interactive parameter adjustment with live preview and instant feedback',
      icon: '⚡',
      gradient: 'from-yellow-500 to-orange-500'
    },
    {
      title: 'Professional Export',
      description: 'High-quality exports with multiple formats and resolutions for any platform',
      icon: '💎',
      gradient: 'from-pink-500 to-red-500'
    },
    {
      title: 'Fast Generation',
      description: 'Create stunning 20-30 second videos in minutes, not hours or days',
      icon: '🚀',
      gradient: 'from-indigo-500 to-purple-500'
    }
  ]

  const pricingPlans = [
    {
      name: 'Starter',
      price: '$29',
      period: '/month',
      description: 'Perfect for content creators and small businesses',
      features: [
        '10 video generations per month',
        'HD quality (1080p)',
        'Basic templates',
        'Email support'
      ],
      popular: false
    },
    {
      name: 'Professional',
      price: '$99',
      period: '/month',
      description: 'Ideal for marketing teams and agencies',
      features: [
        '50 video generations per month',
        '4K quality',
        'All templates + custom styles',
        'Priority support',
        'Commercial license'
      ],
      popular: true
    },
    {
      name: 'Enterprise',
      price: '$299',
      period: '/month',
      description: 'For large organizations and unlimited use',
      features: [
        'Unlimited video generations',
        '4K quality + custom branding',
        'Custom templates',
        'Dedicated support',
        'API access'
      ],
      popular: false
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="container mx-auto px-4 text-center">
          <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <Badge className="mb-6 bg-gradient-to-r from-purple-500 to-pink-500 text-white border-0 px-6 py-2">
              ✨ Powered by Advanced AI Technology
            </Badge>
            
            <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent mb-6 font-playfair leading-tight">
              Create Cinematic Videos
              <br />
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                With AI Magic
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
              Transform your ideas into stunning cinematic showcases. Generate professional-quality videos 
              for product launches, marketing campaigns, and digital content in minutes, not days.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link href="/generate">
                <Button size="lg" className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-4 text-lg font-semibold shadow-lg hover:shadow-purple-500/25 transition-all duration-300">
                  Start Creating Videos
                </Button>
              </Link>
              <Button 
                variant="outline" 
                size="lg" 
                className="border-purple-500/50 text-purple-300 hover:bg-purple-500/10 px-8 py-4 text-lg font-semibold"
              >
                Watch Demo
              </Button>
            </div>
            
            {/* Demo Video Placeholder */}
            <div className="relative max-w-4xl mx-auto">
              <div className="aspect-video rounded-2xl overflow-hidden shadow-2xl border border-purple-500/20">
                <img 
                  src="https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/be16c6b9-bc1f-448a-a2ff-8e39bd2dd488.png" 
                  alt="Cinematic Recipe Ebook Showcase Video Demo with floating tablet and 3D food elements"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-purple-900/20 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Button 
                    size="lg"
                    className="bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20 rounded-full w-20 h-20 p-0"
                  >
                    <div className="w-0 h-0 border-l-[12px] border-l-white border-t-[8px] border-t-transparent border-b-[8px] border-b-transparent ml-1" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Floating Elements */}
        <div className="absolute top-1/4 left-10 animate-bounce delay-300">
          <div className="w-8 h-8 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full opacity-60" />
        </div>
        <div className="absolute top-3/4 right-10 animate-bounce delay-700">
          <div className="w-6 h-6 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full opacity-60" />
        </div>
        <div className="absolute top-1/2 left-1/4 animate-bounce delay-1000">
          <div className="w-4 h-4 bg-gradient-to-r from-pink-400 to-red-400 rounded-full opacity-60" />
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-6 bg-gradient-to-r from-blue-500 to-purple-500 text-white border-0 px-6 py-2">
              🎯 Powerful Features
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 font-playfair">
              Everything You Need for
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent block">
                Professional Videos
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Our AI-powered platform combines cutting-edge technology with intuitive design 
              to deliver cinematic quality videos that captivate your audience.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="bg-white/5 backdrop-blur-sm border-purple-500/20 hover:border-purple-400/40 transition-all duration-300 group">
                <CardContent className="p-6">
                  <div className={`w-16 h-16 bg-gradient-to-r ${feature.gradient} rounded-2xl flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
                  <p className="text-gray-300 leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-6 bg-gradient-to-r from-green-500 to-blue-500 text-white border-0 px-6 py-2">
              💰 Simple Pricing
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 font-playfair">
              Choose Your Creative
              <span className="bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent block">
                Power Level
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Start creating stunning videos today. Upgrade anytime as your needs grow.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {pricingPlans.map((plan, index) => (
              <Card key={index} className={`relative ${plan.popular ? 'bg-gradient-to-b from-purple-500/20 to-pink-500/20 border-purple-400/50' : 'bg-white/5 border-purple-500/20'} backdrop-blur-sm hover:scale-105 transition-all duration-300`}>
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white border-0 px-6 py-2">
                      ⭐ Most Popular
                    </Badge>
                  </div>
                )}
                <CardContent className="p-8 text-center">
                  <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                  <p className="text-gray-300 mb-6">{plan.description}</p>
                  <div className="mb-6">
                    <span className="text-4xl font-bold text-white">{plan.price}</span>
                    <span className="text-gray-300">{plan.period}</span>
                  </div>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="text-gray-300 flex items-center justify-center">
                        <span className="text-green-400 mr-2">✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button 
                    className={`w-full ${plan.popular ? 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700' : 'bg-white/10 hover:bg-white/20 border border-purple-500/50'} text-white`}
                  >
                    Get Started
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 font-playfair">
              Ready to Create Your
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent block">
                Cinematic Masterpiece?
              </span>
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Join thousands of creators who are already transforming their ideas into stunning visual stories.
            </p>
            <Link href="/generate">
              <Button size="lg" className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-12 py-6 text-xl font-semibold shadow-lg hover:shadow-purple-500/25 transition-all duration-300">
                Start Creating Now →
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
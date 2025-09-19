'use client';

import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import { Compass, Target, LineChart, Map, Bot, Quote } from 'lucide-react';
import { useAuth } from '@/context/auth-context';
import { useEffect } from 'react';
import { Footer } from './footer';
import { Header } from './header';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import Image from 'next/image';

const features = [
  {
    icon: <Target className="h-10 w-10 text-primary" />,
    title: 'Personalized Career Matches',
    description: 'Our AI analyzes your interests, skills, and work style to recommend careers that truly fit you.',
    image: '/placeholder-1.jpg',
    dataAiHint: 'career choice',
  },
  {
    icon: <LineChart className="h-10 w-10 text-primary" />,
    title: 'In-Depth Skill Analysis',
    description: 'Visualize how your current abilities stack up against market demand with our skills radar chart.',
    image: '/placeholder-2.jpg',
    dataAiHint: 'skills analysis',
  },
  {
    icon: <Map className="h-10 w-10 text-primary" />,
    title: 'Actionable Learning Roadmaps',
    description: 'Get a step-by-step plan for any career, with curated resources to help you gain the right experience.',
    image: '/placeholder-3.jpg',
    dataAiHint: 'learning plan',
  },
];

const howItWorks = [
    {
      step: 1,
      title: 'Calibrate Your Compass',
      description: 'Answer a few simple questions about your passions and skills.',
    },
    {
      step: 2,
      title: 'Explore Your Matches',
      description: 'Receive personalized career recommendations and explore your options.',
    },
    {
      step: 3,
      title: 'Launch Your Plan',
      description: 'Follow a step-by-step roadmap to achieve your career goals.',
    },
]

export default function Welcome() {
  const router = useRouter();
  const { user, loading } = useAuth();

  useEffect(() => {
    if (!loading && user && !user.isAnonymous) {
      router.push('/dashboard');
    }
  }, [user, loading, router]);

  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Header />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="text-center py-20 md:py-32">
          <div className="container">
            <Compass className="h-16 w-16 text-primary mx-auto mb-6" />
            <h1 className="text-4xl md:text-6xl font-extrabold text-foreground tracking-tight">
              Don't Just Guess Your Future. Navigate It.
            </h1>
            <p className="mt-6 max-w-3xl mx-auto text-lg md:text-xl text-muted-foreground">
              CareerWise Navigator is your AI co-pilot for career discovery. We help you move from confusion to clarity with personalized recommendations, skills analysis, and actionable roadmaps.
            </p>
            <div className="mt-10">
              <Button size="lg" className="text-lg h-12 px-8" onClick={() => router.push('/login')}>
                Find Your Path
              </Button>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-20 bg-secondary">
          <div className="container">
             <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold">A Smarter Way to Plan Your Career</h2>
              <p className="text-lg text-muted-foreground mt-4 max-w-2xl mx-auto">Go beyond simple job boards. Our platform gives you the tools to make intelligent career decisions.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {features.map((feature) => (
                <Card key={feature.title} className="text-center p-8 shadow-md hover:shadow-xl transition-shadow">
                  <div className="flex justify-center mb-4">{feature.icon}</div>
                  <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>
        
        {/* How It Works Section */}
        <section className="py-20">
            <div className="container">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold">Your Journey in 3 Simple Steps</h2>
                </div>
                <div className="relative">
                    {/* The connecting line */}
                    <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-border -translate-y-1/2"></div>
                    
                    <div className="grid md:grid-cols-3 gap-12 relative">
                        {howItWorks.map(item => (
                            <div key={item.step} className="text-center">
                                <div className="flex items-center justify-center h-20 w-20 rounded-full bg-primary text-primary-foreground font-bold text-2xl mx-auto mb-6 border-4 border-background shadow-lg">{item.step}</div>
                                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                                <p className="text-muted-foreground px-4">{item.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>

        {/* Testimonial Section */}
        <section className="py-20 bg-secondary">
            <div className="container text-center max-w-3xl mx-auto">
                <Quote className="h-12 w-12 text-primary mx-auto mb-4" />
                <p className="text-2xl font-medium italic text-foreground">
                    "I was completely lost about what to do after graduation. CareerWise Navigator didn't just give me a list of jobs; it gave me a clear, actionable plan. I finally feel in control of my future."
                </p>
                <p className="text-lg font-semibold mt-6">- Alex Johnson, Student</p>
            </div>
        </section>

        {/* Final CTA */}
        <section className="py-20 text-center">
            <div className="container">
                <h2 className="text-3xl md:text-4xl font-bold">Ready to Find Your Calling?</h2>
                <p className="mt-4 text-lg text-muted-foreground max-w-xl mx-auto">Your personalized career plan is just a few clicks away.</p>
                <div className="mt-8">
                    <Button size="lg" className="text-lg h-12 px-8" onClick={() => router.push('/login')}>
                        Start for Free
                    </Button>
                </div>
            </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}
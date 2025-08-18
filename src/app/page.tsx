
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Stethoscope, Lightbulb, ShieldCheck, HeartPulse, ListChecks, BotMessageSquare, FileText, Quote, Star } from 'lucide-react';
import { AppHeader } from '@/components/med-ai/header';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <AppHeader />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-primary/10 py-20">
          <div className="container mx-auto text-center">
            <h2 className="text-4xl font-bold text-primary font-headline md:text-5xl">
              Intelligent Health Insights at Your Fingertips
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              MedAi Consult uses cutting-edge AI to analyze your symptoms and provide preliminary medical assessments. Get the information you need, right when you need it.
            </p>
            <Link href="/diagnosis">
              <Button size="lg" className="mt-8 transition-transform duration-300 ease-in-out hover:scale-110">
                Start Your Assessment
              </Button>
            </Link>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-20">
          <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center">
            <div>
              <img data-ai-hint="doctor ai" src="https://png.pngtree.com/png-vector/20231215/ourmid/pngtree-doctor-doctor-ai-element-three-dimensional-button-free-pattern-png-image_11355731.png" alt="About MedAi Consult" className="rounded-lg shadow-lg transition-transform duration-300 ease-in-out hover:scale-105" />
            </div>
            <div>
              <h3 className="text-3xl font-bold text-primary font-headline">About MedAi Consult</h3>
              <p className="mt-4 text-muted-foreground">
                MedAi Consult is an innovative tool designed to bridge the gap between you and understanding your health. By leveraging the power of artificial intelligence, we provide a structured and data-driven approach to symptom analysis. Our mission is to empower individuals with accessible and understandable health information, helping them make informed decisions about their well-being.
              </p>
              <p className="mt-4 text-muted-foreground">
                We are committed to providing a secure, private, and user-friendly experience. Your health data is handled with the utmost care, and our AI models are trained to provide responsible and helpful insights.
              </p>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="bg-primary/10 py-20">
          <div className="container mx-auto">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold text-primary font-headline">Why Choose Us?</h3>
              <p className="mt-2 text-muted-foreground">Key features that make MedAi Consult a reliable health companion.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              <Card className="transition-all duration-300 ease-in-out hover:scale-105 hover:-translate-y-2 hover:shadow-2xl">
                <CardHeader className="items-center">
                  <div className="p-3 bg-primary/10 rounded-full">
                    <Lightbulb className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle>AI-Powered Diagnosis</CardTitle>
                </CardHeader>
                <CardContent className="text-center text-muted-foreground">
                  Our advanced AI analyzes your symptoms against a vast medical database to provide potential diagnoses.
                </CardContent>
              </Card>
              <Card className="transition-all duration-300 ease-in-out hover:scale-105 hover:-translate-y-2 hover:shadow-2xl">
                <CardHeader className="items-center">
                  <div className="p-3 bg-primary/10 rounded-full">
                    <ShieldCheck className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle>Risk Assessment</CardTitle>
                </CardHeader>
                <CardContent className="text-center text-muted-foreground">
                  Understand the potential severity and risks associated with your symptoms for better next steps.
                </CardContent>
              </Card>
              <Card className="transition-all duration-300 ease-in-out hover:scale-105 hover:-translate-y-2 hover:shadow-2xl">
                <CardHeader className="items-center">
                  <div className="p-3 bg-primary/10 rounded-full">
                    <HeartPulse className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle>Personalized Advice</CardTitle>
                </CardHeader>
                <CardContent className="text-center text-muted-foreground">
                  Receive customized self-care tips, testing suggestions, and guidance on when to see a doctor.
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
        
        {/* How It Works Section */}
        <section id="how-it-works" className="py-20">
          <div className="container mx-auto">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold text-primary font-headline">How It Works</h3>
              <p className="mt-2 text-muted-foreground">A simple, 3-step process to get your health insights.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8 text-center relative">
              {/* Dashed line connector for desktop */}
              <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 -translate-y-8">
                  <svg width="100%" height="100%">
                      <line x1="16.66%" y1="0" x2="83.33%" y2="0" stroke="hsl(var(--border))" strokeWidth="2" strokeDasharray="8 8"/>
                  </svg>
              </div>
              <div className="flex flex-col items-center gap-4 relative">
                <div className="p-4 bg-primary/10 rounded-full z-10 border-4 border-background transition-transform duration-300 ease-in-out hover:scale-125">
                  <ListChecks className="h-10 w-10 text-primary" />
                </div>
                <h4 className="text-xl font-semibold">1. Provide Details</h4>
                <p className="text-muted-foreground">Fill out our comprehensive and secure form with your symptoms and medical history.</p>
              </div>
              <div className="flex flex-col items-center gap-4 relative">
                <div className="p-4 bg-primary/10 rounded-full z-10 border-4 border-background transition-transform duration-300 ease-in-out hover:scale-125">
                  <BotMessageSquare className="h-10 w-10 text-primary" />
                </div>
                <h4 className="text-xl font-semibold">2. AI Analysis</h4>
                <p className="text-muted-foreground">Our advanced AI analyzes your information against a vast medical database.</p>
              </div>
              <div className="flex flex-col items-center gap-4 relative">
                <div className="p-4 bg-primary/10 rounded-full z-10 border-4 border-background transition-transform duration-300 ease-in-out hover:scale-125">
                  <FileText className="h-10 w-10 text-primary" />
                </div>
                <h4 className="text-xl font-semibold">3. Get Results</h4>
                <p className="text-muted-foreground">Receive your personalized health insights and actionable recommendations.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section id="testimonials" className="bg-primary/10 py-20">
          <div className="container mx-auto">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold text-primary font-headline">What Our Users Say</h3>
              <p className="mt-2 text-muted-foreground">Real stories from people we've helped.</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <Card className="transition-all duration-300 ease-in-out hover:scale-105 hover:-translate-y-2 hover:shadow-2xl">
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <Avatar>
                      <AvatarImage data-ai-hint="person face" src="https://placehold.co/40x40.png" />
                      <AvatarFallback>JD</AvatarFallback>
                    </Avatar>
                    <div>
                      <CardTitle className="text-lg">Jane Doe</CardTitle>
                      <div className="flex items-center gap-0.5 text-yellow-500">
                          <Star className="w-4 h-4 fill-current"/>
                          <Star className="w-4 h-4 fill-current"/>
                          <Star className="w-4 h-4 fill-current"/>
                          <Star className="w-4 h-4 fill-current"/>
                          <Star className="w-4 h-4 fill-current"/>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="flex flex-col gap-4">
                  <Quote className="h-6 w-6 text-primary/50" />
                  <p className="text-muted-foreground">"MedAi Consult gave me clarity when I was worried about my symptoms. The assessment was thorough and easy to understand. Highly recommended!"</p>
                </CardContent>
              </Card>
              <Card className="transition-all duration-300 ease-in-out hover:scale-105 hover:-translate-y-2 hover:shadow-2xl">
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <Avatar>
                      <AvatarImage data-ai-hint="person face" src="https://placehold.co/40x40.png" />
                      <AvatarFallback>MS</AvatarFallback>
                    </Avatar>
                    <div>
                      <CardTitle className="text-lg">Mark Smith</CardTitle>
                       <div className="flex items-center gap-0.5 text-yellow-500">
                          <Star className="w-4 h-4 fill-current"/>
                          <Star className="w-4 h-4 fill-current"/>
                          <Star className="w-4 h-4 fill-current"/>
                          <Star className="w-4 h-4 fill-current"/>
                          <Star className="w-4 h-4 fill-current"/>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="flex flex-col gap-4">
                  <Quote className="h-6 w-6 text-primary/50" />
                  <p className="text-muted-foreground">"An incredible tool. I felt empowered with information before even speaking to a doctor. It helped me ask the right questions."</p>
                </CardContent>
              </Card>
              <Card className="transition-all duration-300 ease-in-out hover:scale-105 hover:-translate-y-2 hover:shadow-2xl">
                 <CardHeader>
                  <div className="flex items-center gap-4">
                    <Avatar>
                      <AvatarImage data-ai-hint="person face" src="https://placehold.co/40x40.png" />
                      <AvatarFallback>LW</AvatarFallback>
                    </Avatar>
                    <div>
                      <CardTitle className="text-lg">Linda White</CardTitle>
                       <div className="flex items-center gap-0.5 text-yellow-500">
                          <Star className="w-4 h-4 fill-current"/>
                          <Star className="w-4 h-4 fill-current"/>
                          <Star className="w-4 h-4 fill-current"/>
                          <Star className="w-4 h-4 fill-current"/>
                          <Star className="w-4 h-4 fill-current"/>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="flex flex-col gap-4">
                  <Quote className="h-6 w-6 text-primary/50" />
                  <p className="text-muted-foreground">"Fast, private, and surprisingly accurate. The peace of mind this service provides is invaluable. A great first step for any health concern."</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Final CTA Section */}
        <section id="cta" className="py-20">
          <div className="container mx-auto text-center">
            <h2 className="text-3xl font-bold text-primary font-headline">Ready to Take Control of Your Health?</h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              Don't wait. Get the insights you need to make informed decisions about your well-being. Our AI-powered assessment is secure, private, and ready when you are.
            </p>
            <Link href="/diagnosis">
              <Button size="lg" className="mt-8 transition-transform duration-300 ease-in-out hover:scale-110">
                Start Your Free Assessment Now
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <footer className="py-4 text-center text-sm text-muted-foreground bg-background text-primary print-hidden">
        © {new Date().getFullYear()} MedAi Consult. All rights reserved.
      </footer>
    </div>
  );
}

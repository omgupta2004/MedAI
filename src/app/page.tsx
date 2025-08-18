import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Stethoscope, Lightbulb, ShieldCheck, HeartPulse } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="bg-primary text-primary-foreground shadow-md">
        <div className="container mx-auto flex items-center justify-between p-4">
          <div className="flex items-center gap-3">
            <Stethoscope className="h-8 w-8 text-white" />
            <h1 className="text-2xl font-bold tracking-tight text-white font-headline">
              MedAi Consult
            </h1>
          </div>
          <nav>
            <Link href="/diagnosis">
              <Button variant="secondary">Get Diagnosis</Button>
            </Link>
          </nav>
        </div>
      </header>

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
              <Button size="lg" className="mt-8">
                Start Your Assessment
              </Button>
            </Link>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-20">
          <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center">
            <div>
              <img data-ai-hint="doctor ai" src="https://png.pngtree.com/png-vector/20231215/ourmid/pngtree-doctor-doctor-ai-element-three-dimensional-button-free-pattern-png-image_11355731.png" alt="About MedAi Consult" className="rounded-lg shadow-lg" />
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
              <Card className="transition-transform duration-300 ease-in-out hover:scale-105 hover:-translate-y-2 hover:shadow-2xl hover:rotate-1">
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
              <Card className="transition-transform duration-300 ease-in-out hover:scale-105 hover:-translate-y-2 hover:shadow-2xl hover:rotate-1">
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
              <Card className="transition-transform duration-300 ease-in-out hover:scale-105 hover:-translate-y-2 hover:shadow-2xl hover:rotate-1">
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
      </main>

      <footer className="py-4 text-center text-sm text-muted-foreground bg-background text-primary">
        © {new Date().getFullYear()} MedAi Consult. All rights reserved.
      </footer>
    </div>
  );
}

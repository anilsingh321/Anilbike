
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { WheelyLogo } from '@/components/ui/wheely-logo';

export default function WelcomePage() {
  return (
    <div className="relative min-h-screen w-full bg-background text-foreground">
      <Image
        src="https://storage.googleapis.com/project-spark-308112-static-content/2024-07-30T10:15:23.238Z-original.png"
        alt="Person riding a bike through a park at dusk"
        fill
        className="object-cover object-center"
        data-ai-hint="person riding bicycle"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
      
      <div className="relative z-10 flex flex-col h-screen p-8 text-white">
        <header className="flex-shrink-0">
          <WheelyLogo className="h-10 w-auto text-white" />
        </header>

        <div className="flex-grow"></div>

        <main className="flex flex-col items-center text-center">
          <h1 className="text-4xl md:text-5xl font-bold font-headline leading-tight">
            Get on the road with ease
          </h1>
          <p className="mt-4 max-w-md text-lg text-white/90">
            Find the perfect ride for your journey, whether it's a quick scooty
            trip or a long bike adventure.
          </p>
        </main>
        
        <footer className="flex-shrink-0 mt-12">
            <div className="flex flex-col gap-4">
                <Button asChild size="lg" className="w-full text-lg h-14 bg-primary hover:bg-primary/90">
                    <Link href="/home">Sign up</Link>
                </Button>
                <Button asChild size="lg" variant="secondary" className="w-full text-lg h-14 bg-white/10 hover:bg-white/20 text-white">
                    <Link href="/home">Log in</Link>
                </Button>
            </div>
          <p className="mt-6 text-center text-sm text-white/70">
            By continuing, you agree to our{' '}
            <Link href="#" className="underline">
              Terms of Service
            </Link>{' '}
            and{' '}
            <Link href="#" className="underline">
              Privacy Policy
            </Link>
            .
          </p>
        </footer>
      </div>
    </div>
  );
}

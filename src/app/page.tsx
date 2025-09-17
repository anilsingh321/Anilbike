'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { WheelyLogo } from '@/components/ui/wheely-logo';
import { auth } from '@/lib/firebase';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, onAuthStateChanged } from 'firebase/auth';
import { useState, useEffect } from 'react';

export default function WelcomePage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        router.push('/home');
      } else {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, [router]);

  const handleSignUp = async () => {
    setLoading(true);
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      toast({ title: 'Sign up successful!', description: 'Redirecting to home page...' });
      // The onAuthStateChanged listener will handle the redirect
    } catch (error: any) {
      toast({ variant: 'destructive', title: 'Sign up failed', description: error.message });
      setLoading(false);
    }
  };

  const handleLogIn = async () => {
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      toast({ title: 'Login successful!', description: 'Redirecting to home page...' });
      // The onAuthStateChanged listener will handle the redirect
    } catch (error: any) {
      toast({ variant: 'destructive', title: 'Login failed', description: error.message });
      setLoading(false);
    }
  };

  if (loading) {
    return (
        <div className="flex items-center justify-center min-h-screen">
          <p>Loading...</p>
        </div>
    );
  }


  return (
    <div className="relative min-h-screen w-full bg-background text-foreground">
      <Image
        src="https://storage.googleapis.com/project-spark-308112-static-content/2024-07-31T05:39:18.490Z-original.png"
        alt="Person riding a bike through a park at dusk"
        fill
        className="object-cover object-center"
        data-ai-hint="person riding bicycle"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent" />
      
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
        
        <footer className="flex-shrink-0 mt-12 w-full max-w-sm mx-auto">
            <div className="flex flex-col gap-4">
                <div className="space-y-2 text-left">
                  <Label htmlFor="email">Email</Label>
                  <Input 
                    id="email" 
                    type="email" 
                    placeholder="you@example.com" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/60"
                  />
                </div>
                <div className="space-y-2 text-left">
                  <Label htmlFor="password">Password</Label>
                  <Input 
                    id="password" 
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="bg-white/10 border-white/20 text-white"
                  />
                </div>
                <Button onClick={handleSignUp} size="lg" className="w-full text-lg h-14 bg-primary hover:bg-primary/90">
                    Sign up
                </Button>
                <Button onClick={handleLogIn} size="lg" variant="secondary" className="w-full text-lg h-14 bg-white/10 hover:bg-white/20 text-white">
                    Log in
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

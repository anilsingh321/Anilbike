
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { auth } from '@/lib/firebase';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  GoogleAuthProvider,
  signInWithPopup,
  User,
} from 'firebase/auth';
import { RideEaseLogo } from '@/components/ui/rideease-logo';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Eye, EyeOff } from 'lucide-react';

const ADMIN_EMAIL = "siganil456@gmail.com";

function GoogleIcon(props: React.SVGProps<SVGSVGElement>) {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 48 48"
        width="24px"
        height="24px"
        {...props}
      >
        <path
          fill="#FFC107"
          d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12s5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24s8.955,20,20,20s20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"
        />
        <path
          fill="#FF3D00"
          d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"
        />
        <path
          fill="#4CAF50"
          d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"
        />
        <path
          fill="#1976D2"
          d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571l6.19,5.238C39.712,35.638,44,29.883,44,24C44,22.659,43.862,21.35,43.611,20.083z"
        />
      </svg>
    );
  }

export default function WelcomePage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(true);
  const [authInProgress, setAuthInProgress] = useState(false);
  const [passwordVisible, setPasswordVisible] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  const handleRedirect = (user: User | null) => {
    if (user) {
      if (user.email === ADMIN_EMAIL) {
        router.push('/admin/dashboard');
      } else {
        router.push('/home');
      }
    } else {
      setLoading(false);
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, handleRedirect);
    return () => unsubscribe();
  }, [router]);

  const handleEmailPasswordAuth = async (isSignUp: boolean) => {
    setAuthInProgress(true);
    try {
      if (isSignUp) {
        if (email === ADMIN_EMAIL) {
            toast({ variant: 'destructive', title: 'Sign up failed', description: 'This email is reserved for administration.' });
            setAuthInProgress(false);
            return;
        }
        await createUserWithEmailAndPassword(auth, email, password);
        toast({ title: 'Sign up successful!', description: 'Redirecting...' });
      } else {
        await signInWithEmailAndPassword(auth, email, password);
        toast({ title: 'Login successful!', description: 'Redirecting...' });
      }
      // The onAuthStateChanged listener will handle the redirect
    } catch (error: any) {
      toast({ variant: 'destructive', title: isSignUp ? 'Sign up failed' : 'Login failed', description: error.message });
      setAuthInProgress(false);
    }
  };
  
  const handleGoogleSignIn = async () => {
    setAuthInProgress(true);
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      if (result.user.email === ADMIN_EMAIL) {
          toast({ title: 'Admin Google sign-in successful!', description: 'Redirecting to dashboard...' });
      } else {
         toast({ title: 'Google sign-in successful!', description: 'Redirecting to home page...' });
      }
      // The onAuthStateChanged listener will handle the redirect
    } catch (error: any) {
      toast({ variant: 'destructive', title: 'Google sign-in failed', description: error.message });
      setAuthInProgress(false);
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
    <div className="flex flex-col items-center justify-center min-h-screen bg-background text-foreground p-6 max-w-sm mx-auto">
      <div className="w-full">
        <div className="flex flex-col items-center text-center mb-10">
            <RideEaseLogo className="h-20 w-20 mb-4"/>
            <h1 className="text-3xl font-bold font-headline">Welcome Back!</h1>
            <p className="text-muted-foreground">Sign in to continue your journey</p>
        </div>

        <Tabs defaultValue="email" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-6">
            <TabsTrigger value="email">Email</TabsTrigger>
            <TabsTrigger value="phone" disabled>Phone</TabsTrigger>
          </TabsList>
          <TabsContent value="email">
            <div className="space-y-4">
              <div className="space-y-2 text-left">
                <Label htmlFor="email">Email Address</Label>
                <Input 
                  id="email" 
                  type="email" 
                  placeholder="Enter your email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-card border-border"
                />
              </div>
              <div className="space-y-2 text-left relative">
                <Label htmlFor="password">Password</Label>
                <Input 
                  id="password" 
                  type={passwordVisible ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="bg-card border-border pr-10"
                />
                <Button 
                    variant="ghost" 
                    size="icon" 
                    className="absolute right-1 top-7 h-8 w-8 text-muted-foreground"
                    onClick={() => setPasswordVisible(!passwordVisible)}
                >
                    {passwordVisible ? <EyeOff size={20}/> : <Eye size={20}/>}
                </Button>
              </div>
              <div className='text-right'>
                <Link href="#" className="text-sm text-primary hover:underline">
                    Forgot Password?
                </Link>
              </div>
            </div>
          </TabsContent>
        </Tabs>
        
        <div className="mt-6 space-y-4">
            <Button onClick={() => handleEmailPasswordAuth(false)} size="lg" className="w-full text-lg h-12" disabled={!email || !password || authInProgress}>
                {authInProgress ? 'Logging in...' : 'Login'}
            </Button>

            <div className="relative flex items-center justify-center text-sm my-6">
                <div className="flex-grow border-t border-border"></div>
                <span className="flex-shrink mx-4 text-muted-foreground">Or continue with</span>
                <div className="flex-grow border-t border-border"></div>
            </div>

            <Button onClick={handleGoogleSignIn} size="lg" variant="outline" className="w-full text-base h-12 flex items-center gap-2" disabled={authInProgress}>
                <GoogleIcon />
                {authInProgress ? 'Signing in...' : 'Continue with Google'}
            </Button>

            <p className="mt-6 text-center text-sm text-muted-foreground">
                Don't have an account?{' '}
                <Button variant="link" className="p-0 h-auto" onClick={() => handleEmailPasswordAuth(true)} disabled={authInProgress || (email === ADMIN_EMAIL) }>
                    {authInProgress ? 'Signing up...' : 'Sign up'}
                </Button>
            </p>
        </div>

      </div>
    </div>
  );
}

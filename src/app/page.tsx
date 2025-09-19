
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
          d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571l6.19,5.238C42.022,35.786,44,30.338,44,24C44,22.659,43.862,21.35,43.611,20.083z"
        />
      </svg>
    );
}

const ADMIN_EMAIL = 'siganil456@gmail.com';

export default function AuthPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [authInProgress, setAuthInProgress] = useState(false);
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        if (currentUser.email === ADMIN_EMAIL) {
          router.push('/admin/dashboard');
        } else {
          router.push('/home');
        }
      } else {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, [router]);

  const handleEmailPasswordAuth = async (isSignUp: boolean) => {
    setAuthInProgress(true);
    try {
      if (isSignUp) {
        await createUserWithEmailAndPassword(auth, email, password);
      } else {
        await signInWithEmailAndPassword(auth, email, password);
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
      await signInWithPopup(auth, provider);
      // The onAuthStateChanged listener will handle the redirect
    } catch (error: any) {
      toast({ variant: 'destructive', title: 'Google sign-in failed', description: error.message });
      setAuthInProgress(false);
    }
  };

  if (loading) {
      return <div className="flex h-screen items-center justify-center">Loading...</div>;
  }
  
  if (user) {
    return null; // Don't render anything while redirecting
  }


  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex flex-col items-center">
          <RideEaseLogo className="h-16 w-16 mb-4" />
          <h1 className="text-3xl font-bold text-center font-headline">Welcome to RideEase</h1>
          <p className="text-muted-foreground text-center">Your ride, your way. Let's get started.</p>
        </div>

        <Tabs defaultValue="login" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="login">Login</TabsTrigger>
                <TabsTrigger value="signup">Sign Up</TabsTrigger>
            </TabsList>
            <TabsContent value="login">
                <div className="space-y-4 pt-4">
                    <div className="space-y-2">
                        <Label htmlFor="login-email">Email Address</Label>
                        <Input id="login-email" type="email" placeholder="name@example.com" value={email} onChange={(e) => setEmail(e.target.value)} disabled={authInProgress} />
                    </div>
                    <div className="space-y-2 relative">
                        <Label htmlFor="login-password">Password</Label>
                        <Input id="login-password" type={showPassword ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} disabled={authInProgress} />
                        <Button variant="ghost" size="icon" className="absolute right-1 bottom-1 h-7 w-7" onClick={() => setShowPassword(!showPassword)}>
                           {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </Button>
                    </div>
                    <Button onClick={() => handleEmailPasswordAuth(false)} disabled={authInProgress || !email || !password} className="w-full">
                      {authInProgress ? 'Logging In...' : 'Login'}
                    </Button>
                </div>
            </TabsContent>
             <TabsContent value="signup">
                 <div className="space-y-4 pt-4">
                    <div className="space-y-2">
                        <Label htmlFor="signup-email">Email Address</Label>
                        <Input id="signup-email" type="email" placeholder="name@example.com" value={email} onChange={(e) => setEmail(e.target.value)} disabled={authInProgress} />
                    </div>
                    <div className="space-y-2 relative">
                        <Label htmlFor="signup-password">Password</Label>
                        <Input id="signup-password" type={showPassword ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} disabled={authInProgress} />
                         <Button variant="ghost" size="icon" className="absolute right-1 bottom-1 h-7 w-7" onClick={() => setShowPassword(!showPassword)}>
                           {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </Button>
                    </div>
                    <Button onClick={() => handleEmailPasswordAuth(true)} disabled={authInProgress || !email || !password} className="w-full">
                       {authInProgress ? 'Signing Up...' : 'Sign Up'}
                    </Button>
                </div>
            </TabsContent>
        </Tabs>

        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-background px-2 text-muted-foreground">Or continue with</span>
          </div>
        </div>

        <Button variant="outline" className="w-full" onClick={handleGoogleSignIn} disabled={authInProgress}>
          <GoogleIcon className="mr-2 h-5 w-5" />
          Google
        </Button>
      </div>
    </div>
  );
}

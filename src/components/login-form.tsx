
"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { MANAGER_EMAIL } from "@/lib/constants";
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from "firebase/auth";
import { useAuth } from "@/firebase";
import { Loader2 } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Info } from "lucide-react";

export function LoginForm() {
  const router = useRouter();
  const { toast } = useToast();
  const auth = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState(process.env.NODE_ENV === 'development' ? MANAGER_EMAIL : '');

  const handleLogin = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);
    const formData = new FormData(event.currentTarget);
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    try {
      await signInWithEmailAndPassword(auth, email, password);
      toast({
        title: "Login Successful",
        description: "Welcome back!",
      });
      router.push("/home");
    } catch (error: any) {
      if (error.code === 'auth/user-not-found' && email === MANAGER_EMAIL) {
        // This is the first-time manager sign-up flow
        try {
          if (password.length < 6) {
             toast({
              variant: "destructive",
              title: "Sign-up Failed",
              description: "Password must be at least 6 characters long.",
            });
            return;
          }
          await createUserWithEmailAndPassword(auth, email, password);
          toast({
            title: "Manager Account Created",
            description: "Your manager account has been created. You are now logged in.",
          });
          router.push("/home");
        } catch (creationError: any) {
          console.error("Sign Up Failed:", creationError);
          toast({
            variant: "destructive",
            title: "Sign-up Failed",
            description: creationError.message || "Could not create your account.",
          });
        }
      } else if (error.code === 'auth/invalid-credential') {
          // User exists, but password was wrong
          toast({
            variant: "destructive",
            title: "Login Failed",
            description: "Invalid email or password. Please try again.",
          });
      }
      else {
        // Handle other errors
        console.error("Login Failed:", error);
        toast({
          variant: "destructive",
          title: "Login Failed",
          description: error.message || "An unexpected error occurred.",
        });
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle className="text-2xl font-headline tracking-tight">Login</CardTitle>
        <CardDescription>
          For the first-time manager, enter your email and a new password to create your account.
        </CardDescription>
      </CardHeader>
      <form onSubmit={handleLogin}>
        <CardContent className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="manager@example.com"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              readOnly={process.env.NODE_ENV === 'development'}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="password">Password</Label>
            <Input id="password" name="password" type="password" required defaultValue={process.env.NODE_ENV === 'development' ? '12345678' : ''} />
          </div>
        </CardContent>
        <CardFooter>
          <Button className="w-full" type="submit" disabled={isLoading}>
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Sign in
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}

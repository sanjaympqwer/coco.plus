
"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { updatePassword, signOut } from "firebase/auth"
import { useAuth, useUser } from "@/firebase"
import { useToast } from "@/hooks/use-toast"
import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Loader2 } from "lucide-react"

const SECRET_KEY = "iamtheownerofcocoplus1";

const formSchema = z.object({
  newPassword: z.string().min(6, "Password must be at least 6 characters long."),
  confirmPassword: z.string(),
  secretKey: z.string().refine(val => val === SECRET_KEY, {
    message: "The secret key is incorrect.",
  }),
}).refine(data => data.newPassword === data.confirmPassword, {
  message: "Passwords do not match.",
  path: ["confirmPassword"],
});

export default function ChangePasswordPage() {
  const router = useRouter();
  const auth = useAuth();
  const { user } = useUser();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      newPassword: "",
      confirmPassword: "",
      secretKey: "",
    },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    if (!user || !user.email) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "You must be logged in to change your password.",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      // The `auth/requires-recent-login` error is a security feature. 
      // The correct way to handle this without knowing the user's current password is
      // to guide them to re-authenticate. The simplest flow is to log them out and
      // have them log back in, as attempting to re-authenticate programmatically here
      // without the original password is not feasible on the client-side.
      
      await updatePassword(user, values.newPassword);
      
      toast({
        title: "Success!",
        description: "Your password has been changed successfully. You will be logged out.",
      });
      
      await signOut(auth);
      router.push("/login");

    } catch (error: any) {
      if (error.code === 'auth/requires-recent-login') {
         toast({
            variant: "destructive",
            title: "Session Expired",
            description: "For security, please log out and log back in before changing your password.",
         });
         // The user cannot proceed without re-authenticating, so we log them out.
         await signOut(auth);
         router.push('/login');
      } else {
        console.error("Password Update Error:", error);
        toast({
          variant: "destructive",
          title: "Password Change Failed",
          description: error.message || "An error occurred. Please try again.",
        });
      }
    } finally {
        setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <PageHeader title="Change Password" />
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <Card>
            <CardHeader>
              <CardTitle>Set a New Password</CardTitle>
              <CardDescription>
                Enter a new password and the secret key to confirm your identity.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <FormField
                control={form.control}
                name="newPassword"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>New Password</FormLabel>
                    <FormControl>
                      <Input type="password" placeholder="••••••••" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="confirmPassword"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Confirm New Password</FormLabel>
                    <FormControl>
                      <Input type="password" placeholder="••••••••" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="secretKey"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Secret Key</FormLabel>
                    <FormControl>
                      <Input type="password" placeholder="Your secret key" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
            <CardFooter>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Change Password
              </Button>
            </CardFooter>
          </Card>
        </form>
      </Form>
    </div>
  );
}

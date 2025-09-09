import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Link } from '@inertiajs/react';

export function SignupForm({
  className,
  ...props
}: React.ComponentProps<"form">) {
  return (
    <form 
      autoComplete="off" 
      className={cn("flex flex-col gap-6", className)} 
      {...props}
    >
        <div className="flex flex-col items-center gap-2 text-center">
            <h1 className="text-2xl font-bold">Step Into the Future !</h1>
            <p className="text-muted-foreground text-sm text-balance">
              Enter your details to create your account
            </p>
        </div>
        
        <div className="grid gap-4">
           <div className="flex items-center gap-5">
                <div className="grid gap-3">
                    <label htmlFor="first-name">First Name</label>
                    <Input 
                      id="first-name"  
                      name="first-name" 
                      type="text" 
                      placeholder="First Name" 
                      autoComplete="off"    // 🔒 désactive autofill
                      required 
                      className="py-5 font-bold shadow-amber-50" 
                    />
                </div>

                <div className="grid gap-3">
                    <label htmlFor="last-name">Last Name</label>
                    <Input 
                      id="last-name" 
                      name="last-name" 
                      type="text" 
                      placeholder="Last Name" 
                      autoComplete="off"    // 🔒
                      required 
                      className="py-5 font-bold shadow-amber-50"
                    />
                </div>
           </div>

            <div className="grid gap-3">
                <Label htmlFor="email">Email</Label>
                <Input 
                  id="email"  
                  name="email" 
                  type="email" 
                  placeholder="m@example.com" 
                  autoComplete="off"    // 🔒
                  required 
                  className="py-5 font-bold shadow-amber-50"
                />
            </div>

            <div className="grid gap-3">
                <div className="flex items-center">
                    <Label htmlFor="password">Password</Label>
                    <Link href="/forgot-password" className="ml-auto text-sm underline-offset-4 hover:underline">
                      Forgot your password?
                    </Link>
                </div>
                <Input 
                  id="password"  
                  name="password" 
                  type="password" 
                  placeholder="Password" 
                  autoComplete="new-password"   // 🔒 empêche remplissage auto
                  required 
                  className="py-5 font-bold shadow-amber-50"
                />
            </div>

            <div className="grid gap-3">
                <Label htmlFor="password-confirmation">Password Confirmation</Label>
                <Input 
                  id="password-confirmation" 
                  name="password-confirmation" 
                  type="password" 
                  placeholder="Password Confirmation" 
                  autoComplete="new-password"   // 🔒
                  required 
                  className="py-5 font-bold shadow-amber-50"
                />
            </div>

            <Button type="submit" className="w-full cursor-pointer">
                Create Account
            </Button>

            <div className="after:border-border relative text-center text-sm after:absolute after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-t">
                <span className="relative z-10 px-2" style={{backgroundColor:"#121217"}}>
                    Or continue with
                </span>
            </div>

            <Button variant="outline" className="w-full cursor-pointer">
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 48 48"
                    width="20"
                    height="20">
                    <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.61l6.84-6.84C36.46 2.67 30.71 0 24 0 14.7 0 6.6 5.42 2.6 13.26l7.98 6.2C12.66 13.69 17.9 9.5 24 9.5z"/>
                    <path fill="#4285F4" d="M46.5 24.5c0-1.64-.15-3.21-.43-4.71H24v9.02h12.7c-.55 2.94-2.18 5.43-4.64 7.1l7.35 5.71c4.29-3.96 6.79-9.8 6.79-17.12z"/>
                    <path fill="#FBBC05" d="M10.58 28.07A14.48 14.48 0 019.5 24c0-1.41.24-2.76.68-4.07l-7.98-6.2A23.83 23.83 0 000 24c0 3.87.93 7.53 2.6 10.77l7.98-6.7z"/>
                    <path fill="#34A853" d="M24 48c6.48 0 11.9-2.13 15.87-5.81l-7.35-5.71c-2.05 1.39-4.68 2.2-8.52 2.2-6.1 0-11.34-4.19-13.13-9.97l-7.98 6.7C6.6 42.58 14.7 48 24 48z"/>
                </svg>
                <span className="ml-2">Sign up with Google</span>
            </Button>
        </div>

        <div className="text-center text-sm">
            Already have an account ?&nbsp;
            <Link href="/login" className="underline underline-offset-4">
                Log in
            </Link>
        </div>
    </form>
  )
}

import { GalleryVerticalEnd } from "lucide-react"

import {SignupForm} from "@/components/signup-form"


export default function LoginPage() {
  return (
    <div className="grid min-h-svh lg:grid-cols-2" style={{backgroundColor:"#121217"}}>
        <div className="flex flex-col gap-4 p-6 md:p-10">
            <div className="flex justify-between items-center">
                <a href="/" className="flex items-center font-bold">
                    <div className="text-primary-foreground flex size-10 items-center justify-center rounded-md">
                        <img src="/assets/logo.png" className="w-10 h-10" />
                    </div>
                    <span>TradeTracker</span> 
                </a>

                <a href="/">
                    <button className=" py-1 w-38 text-white rounded-2xl bg-[#393939] hover:bg-[#585858]  transition-colors duration-700 cursor-pointer">
                        Back to website
                    </button>
                </a>
            </div>

            <div className="flex flex-1 items-center justify-center">
                <div className="w-full max-w-xs">
                    <SignupForm />
                </div>
            </div>
        </div>

        <div className="bg-muted relative hidden lg:block">
            <img
            src="/assets/signup/step10.png"
            alt="Image"
            className="absolute inset-0 h-full w-full object-cover "/>
        </div>
    </div>
  )
}

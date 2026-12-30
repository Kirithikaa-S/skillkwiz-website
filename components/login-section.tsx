"use client"

import Image from "next/image";
import ForgotPassword from "@/components/forgot-password";
import Link from "next/link"
import { useRouter } from "next/navigation"

export default function LoginSection() {
  const router = useRouter()

  return (
    <section className="py-10 bg-[#000c2a]">
      <div className="max-w-5xl mx-auto px-6">
        <div className="bg-white rounded-lg overflow-hidden shadow-xl flex flex-col md:flex-row">
          {/* Left side - light illustration */}
          <div className="relative w-full md:w-1/2 min-h-[260px] bg-white">
            <Image
              src="/images/blogpage/4.png"
              alt="Candidates writing an assessment"
              fill
              sizes="(max-width: 768px) 100vw, 512px"
              className="object-cover"
            />
          </div>

          {/* Right side - Login Form */}
          <div className="w-full md:w-1/2 bg-[#00418d] p-8 flex items-center">
            <div className="w-full">
              <h2 className="text-xl font-bold text-white mb-6">Sign in to Skill Kwiz</h2>
              <p className="text-sm text-white/80 mb-4">Preview only: sign-in is not connected yet.</p>

              <form
                className="space-y-4"
                onSubmit={(e) => {
                  e.preventDefault()
                  router.push("/services")
                }}
              >
                <div>
                  <input
                    type="email"
                    aria-label="Email"
                    required
                    placeholder="Email"
                    className="w-full bg-gray-200 text-gray-800 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00a8e8]"
                  />
                </div>

                <div>
                  <input
                    type="password"
                    aria-label="Password"
                    required
                    placeholder="Password"
                    className="w-full bg-gray-200 text-gray-800 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00a8e8]"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <label className="flex items-center text-white">
                    <input type="checkbox" disabled className="h-4 w-4 mr-2" />
                    Remember me
                  </label>
                  <ForgotPassword className="text-sm text-white" />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#f73e5d] text-white p-3 rounded-md text-[19px] font-bold hover:bg-opacity-90 transition-all"
                >
                  Sign In
                </button>

                <p className="text-center text-white">
                  New here?{" "}
                  <Link className="whitespace-nowrap underline" href="/services?signup=employee">Employee sign up</Link>
                  {" | "}
                  <Link className="whitespace-nowrap underline" href="/services?signup=employer">Employer sign up</Link>
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}


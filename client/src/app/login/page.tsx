"use client"

import React, { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { useGetMeQuery, useLoginMutation } from "@/state/api"
import { useAuth } from "../hooks/useAuth"
import { Eye, EyeOff } from "lucide-react"

interface ApiError {
  data?: {
    message?: string
  }
}

function isApiError(err: unknown): err is ApiError {
  return typeof err === "object" && err !== null && "data" in err
}

const LoginPage = () => {
  useAuth("/registrar", false)

  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState("")
  const router = useRouter()

  

  const [login, { isLoading }] = useLoginMutation()
  const { refetch } = useGetMeQuery();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    try {
      const result = await login({ username, password }).unwrap()
      if (result.ok) {
        await refetch();
        router.push("/registrar")
      } else {
        setError("Invalid username or password")
      }
    } catch (err: unknown) {
      console.error(err)
      if (isApiError(err)) {
        setError(err.data?.message || "Login failed. Please try again.")
      } else {
        setError("Login failed. Please try again.")
      }
    }
  }

  return (
    <div className="flex justify-center p-20">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">
        <h1 className="text-2xl font-bold text-center text-gray-800 mb-6">
          Login
        </h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {/* Username */}
          <div>
            <label className="block text-gray-600 mb-1">Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
              placeholder="Enter your username"
            />
          </div>

          {/* Password with show/hide */}
          <div>
            <label className="block text-gray-600 mb-1">Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full px-4 py-2 pr-10 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
                placeholder="Enter your password"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute inset-y-0 right-3 flex items-center text-gray-500 hover:text-gray-700"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <p className="text-red-500 text-sm font-medium">{error}</p>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-blue-600 text-white font-semibold py-2 rounded-lg hover:bg-blue-500 transition-colors disabled:opacity-50"
          >
            {isLoading ? "Logging in..." : "Login"}
          </button>
        </form>

        <div className="text-center mt-6">
          <span>Back to </span>
          <Link href="/" className="text-blue-600 underline hover:text-blue-800">
            Student Page
          </Link>
        </div>
      </div>
    </div>
  )
}

export default LoginPage

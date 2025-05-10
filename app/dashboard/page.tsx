"use client"

import { useSession } from "next-auth/react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function Dashboard() {
  const { data: session } = useSession()

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="mb-6 text-3xl font-bold">Dashboard</h1>
      <Card>
        <CardHeader>
          <CardTitle>Welcome, {session?.user?.name}!</CardTitle>
          <CardDescription>You are now signed in to your account</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <p>
              <strong>Email:</strong> {session?.user?.email}
            </p>
            <p>
              <strong>User ID:</strong> {session?.user?.id}
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

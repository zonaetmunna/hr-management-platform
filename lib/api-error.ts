import { HttpError } from "@/lib/http-error"
import { NextResponse } from "next/server"

export function errorResponse(error: unknown, logMessage: string) {
  if (error instanceof HttpError) {
    return NextResponse.json({ error: error.message }, { status: error.status })
  }
  console.error(logMessage, error)
  return NextResponse.json({ error: "Internal server error" }, { status: 500 })
}

import { redirect } from "next/navigation"

// Signed-in users never get here: middleware sends them to their org.
export default function Home() {
  redirect("/login")
}

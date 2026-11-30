import { redirect } from "next/navigation";

export async function Main() {
  return redirect("/auth/login")
}
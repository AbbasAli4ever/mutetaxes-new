// Middleware handles geo-based redirect to the correct locale.
// This file is a fallback in case middleware doesn't run (e.g. static export).
import { redirect } from "next/navigation";

export default function RootPage() {
  redirect("/en");
}

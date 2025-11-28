"use client";
import { useRouter } from "next/navigation";
import LoginForm from "@/components/LoginForm";
import { loginUser } from "../lib/auth";

export default function LoginPage() {
  const router = useRouter();

  async function handleEmailLogin(email, password) {
    await loginUser(email, password);
    router.push("/"); // redirect after login
  }

  return <LoginForm onEmailLogin={handleEmailLogin} />;
}

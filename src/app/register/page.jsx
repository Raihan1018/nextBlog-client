"use client";
import AuthForm from "@/components/AuthForm";
import { useRouter } from "next/navigation";
import { registerUser } from "../lib/auth";

export default function RegisterPage() {
  const router = useRouter();

  async function handleRegister(email, password) {
    await registerUser(email, password);
    router.push("/login"); // redirect after success
  }

  return <AuthForm title="Register" onSubmit={handleRegister} />;
}

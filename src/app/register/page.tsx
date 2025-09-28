import AuthForm from "@/components/forms/AuthForm";

export default function RegisterPage() {
  return (
    <div className="max-w-sm mx-auto mt-20">
      <h1 className="text-2xl font-bold mb-4">Register</h1>
      <AuthForm mode="register" />
    </div>
  );
}
import AuthForm from "@/components/forms/AuthForm";

export default function LoginPage() {
  return (
    <div className="max-w-sm mx-auto mt-20">
      <h1 className="text-2xl font-bold mb-4">Login</h1>
      <AuthForm mode="login" />
    </div>
  );
}
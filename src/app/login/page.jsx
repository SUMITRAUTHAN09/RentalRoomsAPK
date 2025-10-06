import Link from "next/link";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
export default function LoginPage() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-sm">
        <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>
        <Input
          type="email"
          placeholder="Email/Number"
          className="w-full p-3 mb-4 border border-gray-300 rounded"
        />
        <Input
          type="password"
          placeholder="Password"
          className="w-full p-3 mb-6 border border-gray-300 rounded"
        />
        <Button className="w-full bg-blue-600 text-white py-3 rounded hover:bg-blue-700 transition">
          Login
        </Button>
        <p className="mt-4 text-center text-sm text-gray-600">
          Not have an account?{" "}
          <Link href="/signup" className="text-blue-400 hover:text-blue-600">
            Sign up
          </Link>
        </p>
        <p className="mt-10 text-center text-sm text-gray-600">
          <Link
            href="/forgetpassword"
            className="text-blue-500 hover:text-red-600 mt-4 text-center "
          >
            Forget Password !
          </Link>
        </p>
      </div>
    </div>
  );
}

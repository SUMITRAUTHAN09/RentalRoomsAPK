import Link from "next/link";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
export default function SignUpPage() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-sm">
        <h2 className="text-2xl font-bold mb-6 text-center">Sign Up</h2>
        <Input
          type="email"
          placeholder="Email"
          className="w-full p-3 mb-4 border border-gray-300 rounded"
        />
        <Input
          type="tel"
          placeholder="Number"
          className="w-full p-3 mb-6 border border-gray-300 rounded"
        />
        <Input
          type="password"
          placeholder="Password"
          className="w-full p-3 mb-6 border border-gray-300 rounded"
        />
        <Button className="w-full bg-blue-600 text-white py-3 rounded hover:bg-blue-700 transition">
          Sign up
        </Button>

        <p className="text-center p-5">Quick Access</p>
        <div className="flex justify-between">
          <Button className="w-40 bg-red-600 text-white py-3 rounded hover:bg-red-400 transition mr-2">
            Google
          </Button>
          <Button className="w-40 bg-purple-800 text-white py-3 rounded hover:bg-purple-900 transition ml-2">
            Instagran
          </Button>
        </div>

        <p className="mt-4 text-center text-sm text-gray-600">
          Already have an account?{" "}
          <Link href="/login" className="text-blue-400 hover:text-blue-600">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

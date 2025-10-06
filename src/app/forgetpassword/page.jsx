import Link from "next/link";
import { Input } from "../../components/ui/input";
export default function ForgetPasswordPage() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-sm">
        <h2 className="text-2xl font-bold mb-6 text-center">Porgot Password</h2>
        <Input
          type="email"
          placeholder="Email"
          className="w-full p-3 mb-4 border border-gray-300 rounded"
        />

        <Link
          className="block w-full text-center bg-blue-600 text-white py-3 rounded mb-4 hover:bg-blue-700 transition"
          href="/newpassword"
        >
          Continue
        </Link>

        <p className="mt-4 text-center text-sm text-gray-600">
          {"< "}go to{" "}
          <Link href="/login" className="text-blue-400 hover:text-blue-600">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

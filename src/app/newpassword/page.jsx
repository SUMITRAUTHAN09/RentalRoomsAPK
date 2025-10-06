import Link from "next/link";
import { Input } from "../../components/ui/input";
export default function NewPassword() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-sm">
        <h2 className="text-2xl font-bold mb-6 text-center">New Password</h2>
        <Input
          type="password"
          placeholder="Password"
          className="w-full p-3 mb-6 border border-gray-300 rounded"
        />
        <Input
          type="password"
          placeholder="re-Password"
          className="w-full p-3 mb-6 border border-gray-300 rounded"
        />
        <Link
          className="block w-full text-center bg-blue-600 text-white py-3 rounded mb-4 hover:bg-blue-700 transition"
          href="/login"
        >
          Change
        </Link>
      </div>
    </div>
  );
}

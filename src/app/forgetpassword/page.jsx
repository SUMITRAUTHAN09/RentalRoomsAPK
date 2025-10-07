import Link from "next/link";
import { Input } from "../../components/ui/input";
export default function ForgetPasswordPage() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-white-400 ">
      <div className="flex  w-250 aspect-square justify-center  bg-blue rounded-lg shadow-lg overflow-hidden  bg-gradient-to-b from-orange-300 via-pink-400 to-purple-600">
        <div className="relative w-full md:w-1/2 flex items-center justify-center   bg-gradient-to-b from-orange-300 via-pink-400 to-purple-600">
          <div className="relative w-full max-w-md p-10 bg-white/30 backdrop-blur-md border border-white/40 rounded-2xl shadow-2xl">
            <h2 className="text-2xl font-bold mb-6 text-center">
              Porgot Password
            </h2>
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
      </div>
    </div>
  );
}

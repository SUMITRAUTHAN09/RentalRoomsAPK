import Link from "next/link";
import { Input } from "../../components/ui/input";
export default function NewPassword() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-white-400 ">
      <div className="flex  w-250 aspect-square justify-center  bg-blue rounded-lg shadow-lg overflow-hidden  bg-gradient-to-b from-orange-300 via-pink-400 to-purple-600">
        <div className="relative w-full md:w-1/2 flex items-center justify-center   bg-gradient-to-b from-orange-300 via-pink-400 to-purple-600">
          <div className="relative w-full max-w-md p-10 bg-white/30 backdrop-blur-md border border-white/40 rounded-2xl shadow-2xl">
            <h2 className="text-2xl font-bold mb-6 text-center">
              New Password
            </h2>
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
      </div>
    </div>
  );
}

import Image from "next/image";
import Link from "next/link";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
export default function SignUpPage() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-white-400">
      <div className="flex  w-250 aspect-square justify-center  bg-blue rounded-lg shadow-lg overflow-hidden bg-gradient-to-b from-orange-300 via-pink-400 to-purple-600">
        <div className="hidden md:flex w-1/2 items-center justify-center bg-blue-900 relative">
          <div className="absolute inset-0">
            <Image
              src="/login4.jpg"
              alt="RentalRooms Login"
              fill
              className="object-cover opacity-80"
              priority
            />
          </div>
          <div className="absolute z-10 text-center text-white px-6">
            <h1 className="text-3xl font-bold mb-4 drop-shadow-lg">
              RENTAL ROOMS
            </h1>
            <p className="text-lg font-medium">
              “Find your perfect stay — Comfort & Convenience at your
              fingertips.”
            </p>
          </div>
        </div>

        <div className="relative w-full md:w-1/2 flex items-center justify-center  min-h-screen bg-gradient-to-b from-orange-300 via-pink-400 to-purple-600">
          <div className="relative w-full max-w-md p-10 bg-white/30 backdrop-blur-md border border-white/40 rounded-2xl shadow-2xl">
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
      </div>
    </div>
  );
}

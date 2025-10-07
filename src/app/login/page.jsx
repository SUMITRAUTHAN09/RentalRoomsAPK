import Image from "next/image";
import Link from "next/link";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";

export default function LoginPage() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-white-400">
      <div className="flex w-250  aspect-square justify-center  bg-blue rounded-lg shadow-lg overflow-hidden   bg-gradient-to-b from-orange-300 via-pink-400 to-purple-600">
        <div className="hidden md:flex w-1/2 items-center justify-center bg-blue-900 relative">
          <div className="absolute inset-0">
            <Image
              src="/login1.jpg"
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
            <h2 className="text-2xl font-bold mb-6 text-center text-blue-800">
              Login
            </h2>

            <form className="space-y-4">
              <Input
                type="email"
                placeholder="Email / Phone Number"
                className="w-full"
              />
              <Input
                type="password"
                placeholder="Password"
                className="w-full"
              />

              <Button className="w-full bg-blue-600 text-white hover:bg-blue-700">
                Login
              </Button>
            </form>

            <p className="mt-4 text-center text-sm">
              <Link
                href="/forgetpassword"
                className="text-blue-500 hover:text-red-600"
              >
                Forgot Password?
              </Link>
            </p>

            <p className="mt-4 text-center text-sm text-black-600">
              Don’t have an account?{" "}
              <Link
                href="/signup"
                className="text-blue-500 hover:text-blue-800"
              >
                Sign up
              </Link>
            </p>

            <div className="mt-6">
              <p className="text-center text-sm text-black-500 mb-4">
                Or continue with
              </p>
              <div className="flex space-x-3">
                <Button
                  variant="outline"
                  className="flex-1 border-red-500 text-red-600 hover:bg-red-500"
                >
                  Google
                </Button>
                <Button
                  variant="outline"
                  className="flex-1 border-blue-600 text-blue-600 hover:bg-blue-500"
                >
                  Facebook
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

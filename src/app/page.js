import Link from "next/link";

export default function Home() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-sm">
        <h2 className="text-2xl font-bold mb-6 text-center">Welcome to Rental Rooms</h2>
        <div className="text-center">
          <p className="mb-4">Please login or sign up to continue.</p>
          <Link
            href="/login"
            className="inline-block bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition mr-2"
          >
            Login
          </Link>
          <Link
            href="/signup"
            className="inline-block bg-green-600 text-white py-2 px-4 rounded hover:bg-green-700 transition"
          >
            Sign Up
          </Link>
         
        </div>
      </div>
    </div>
  );
}

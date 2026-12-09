import { Link } from "react-router-dom";

function NotFound() {
    return (
        <div className="min-h-screen bg-gray-950 text-white flex items-center justify-center px-4 py-12">
            <div className="max-w-md w-full bg-gray-900 border border-gray-800 rounded-2xl p-8 text-center space-y-5 shadow-xl">
                <p className="text-5xl font-extrabold tracking-tight text-blue-500">
                    404
                </p>

                <div className="space-y-2">
                    <h1 className="text-2xl font-bold text-white">
                        Page Not Found
                    </h1>
                    <p className="text-sm text-gray-400 leading-relaxed">
                        The page or movie link you are looking for doesn't exist or may have been moved.
                    </p>
                </div>

                <div className="pt-2">
                    <Link
                        to="/"
                        className="inline-block px-5 py-2.5 text-sm font-medium rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                    >
                        Back to Home
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default NotFound;
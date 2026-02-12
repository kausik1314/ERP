import LoginForm from "@/components/auth/LoginForm";

export default function LoginPage() {
    return (
        <div className="min-h-screen flex items-center justify-center relative">
            {/* We rely on the global Background3D in layout.tsx */}

            <div className="container mx-auto px-4 flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-24 h-full">

                {/* Left Side: Text/Branding (Visually balanced with 3D background elements) */}
                <div className="hidden lg:flex flex-col items-start max-w-lg z-10">
                    <h1 className="text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-gray-800 to-gray-600 dark:from-white dark:to-gray-300 leading-tight">
                        Campus<br />Sphere
                    </h1>
                    <p className="mt-6 text-xl text-gray-600 dark:text-gray-300 backdrop-blur-sm bg-white/10 p-4 rounded-xl border border-white/20">
                        Experience the future of academic management.
                        Immersive, efficient, and tailored for you.
                    </p>
                    <div className="mt-8 flex gap-4">
                        <div className="px-6 py-2 rounded-full bg-white/20 backdrop-blur-md border border-white/10 text-sm font-medium">
                            Student
                        </div>
                        <div className="px-6 py-2 rounded-full bg-white/20 backdrop-blur-md border border-white/10 text-sm font-medium">
                            Teacher
                        </div>
                        <div className="px-6 py-2 rounded-full bg-white/20 backdrop-blur-md border border-white/10 text-sm font-medium">
                            Admin
                        </div>
                    </div>
                </div>

                {/* Right Side: Login Form */}
                <div className="w-full max-w-md z-10">
                    <LoginForm />
                </div>
            </div>
        </div>
    );
}

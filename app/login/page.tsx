'use client';

import Button from '@/components/Button';
import InputField from '@/components/InputField';



import { useRouter } from 'next/navigation';
import { useState } from 'react';
import * as z from 'zod';

const loginSchema = z.object({
    email: z.string().email(),
    password: z.string().min(8),
});

export default function Login() {
    const router = useRouter();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleLogin = () => {
        try {
            setError('');
            loginSchema.parse({ email, password });
            router.push('/dashboard');
        } catch (err) {
            if (err instanceof z.ZodError) setError(err.issues[0].message);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 via-yellow-50 to-orange-100">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">

                {/* Header */}
                <div className="text-center mb-8">
                    <h2 className="text-3xl font-extrabold text-orange-600">
                        Delivery Login
                    </h2>
                    <p className="text-sm text-gray-500 mt-1">
                        Login to continue with GrabGo
                    </p>
                </div>


                <div className="space-y-5">
                    <InputField
                        label="Email Address"
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    <InputField
                        label="Password"
                        type="password"
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </div>


                {error && (
                    <p className="text-red-500 text-sm text-center mt-4">
                        {error}
                    </p>
                )}


                <div className="mt-6">
                    <Button label="Login" onClick={handleLogin} />
                </div>


                <div className="text-center mt-6 text-sm text-gray-500">
                    Don’t have an account?{" "}
                    <span className="text-orange-600 font-semibold cursor-pointer hover:underline">
                        Register
                    </span>
                </div>

            </div>
        </div>
    );

}

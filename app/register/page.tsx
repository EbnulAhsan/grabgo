'use client';

import Button from '@/components/Button';
import InputField from '@/components/InputField';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import * as z from 'zod';

const registerSchema = z.object({
    firstName: z.string().min(1),
    lastName: z.string().min(1),
    email: z.string().email(),
    password: z.string().min(8),
    phoneNumber: z.string().length(11),

    dateOfBirth: z.string().min(1),
});

export default function Register() {
    const router = useRouter();
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');

    const [dateOfBirth, setDateOfBirth] = useState('');
    const [error, setError] = useState('');

    const handleRegister = () => {
        try {
            setError('');
            registerSchema.parse({ firstName, lastName, email, password, phoneNumber, dateOfBirth });
            router.push('/login');
        } catch (err) {
            if (err instanceof z.ZodError) setError(err.issues[0].message);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 to-yellow-100">
            <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl p-8">


                <div className="text-center mb-8">
                    <h2 className="text-3xl font-extrabold text-orange-600">
                        GrabGo Delivery Register
                    </h2>
                    <p className="text-sm text-gray-500 mt-1">
                        Create your account to get started
                    </p>
                </div>


                <div className="space-y-4">
                    <InputField
                        label="First Name"
                        onChange={(e) => setFirstName(e.target.value)}
                    />
                    <InputField
                        label="Last Name"
                        onChange={(e) => setLastName(e.target.value)}
                    />
                    <InputField
                        label="Email"
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    <InputField
                        label="Phone Number"
                        onChange={(e) => setPhoneNumber(e.target.value)}
                    />




                    <InputField
                        label="Date of Birth"
                        type="date"
                        onChange={(e) => setDateOfBirth(e.target.value)}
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


                <div className="mt-3">
                    <Button label="Register" onClick={handleRegister} />
                </div>


            </div>
        </div>
    );

}

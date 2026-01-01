import Link from 'next/link';

export default function Navbar({ title }: { title: string }) {
    return (
        <nav className="flex justify-between p-4 bg-blue-600 text-white">
            <h2 className="font-bold">{title}</h2>
            <div className="space-x-4">
                <Link href="/">Home</Link>
                <Link href="/login">Login</Link>
                <Link href="/register">Register</Link>
            </div>
        </nav>
    );
}

'use client';

interface ButtonProps {
    label: string;
    onClick: () => void;
    type?: 'button' | 'submit';
}

export default function Button({ label, onClick, type = 'button' }: ButtonProps) {
    return (
        <button
            type={type}
            onClick={onClick}
            className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition-colors"
        >
            {label}
        </button>
    );
}

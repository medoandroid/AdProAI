import React from 'react';

export const Footer: React.FC = () => {
    return (
        <footer className="text-center p-4 mt-8 text-zinc-500 dark:text-zinc-600 text-sm">
            <p>
                <a
                    href="https://www.facebook.com/DevMeDoAnDrOiD"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors"
                >
                    جميع الحقوق محفوظة بواسطة Mohamed Ayman MeDoAnDrOiD 2025 – 2026
                </a>
            </p>
        </footer>
    );
};
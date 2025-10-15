import React from 'react';

type Theme = 'light' | 'dark';

interface HeaderProps {
    theme: Theme;
    setTheme: (theme: Theme) => void;
    onApiKeyManagerOpen: () => void;
}

const SunIcon = () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6"><path d="M12 2.25a.75.75 0 01.75.75v1.5a.75.75 0 01-1.5 0v-1.5A.75.75 0 0112 2.25zM7.06 7.06a.75.75 0 011.06-1.06l1.06 1.06a.75.75 0 01-1.06 1.06l-1.06-1.06zM15.88 7.06a.75.75 0 011.06 1.06l-1.06 1.06a.75.75 0 11-1.06-1.06l1.06-1.06zM12 15a3 3 0 100-6 3 3 0 000 6zM21.75 12a.75.75 0 01-.75.75h-1.5a.75.75 0 010-1.5h1.5a.75.75 0 01.75.75zM15.88 16.94a.75.75 0 011.06-1.06l1.06 1.06a.75.75 0 01-1.06 1.06l-1.06-1.06zM7.06 16.94a.75.75 0 011.06 1.06l-1.06 1.06a.75.75 0 11-1.06-1.06l1.06-1.06zM12 21.75a.75.75 0 01.75-.75v-1.5a.75.75 0 01-1.5 0v1.5a.75.75 0 01.75.75zM4.25 12a.75.75 0 01-.75.75h-1.5a.75.75 0 010-1.5h1.5a.75.75 0 01.75.75z"/></svg>;
const MoonIcon = () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6"><path fillRule="evenodd" d="M9.528 1.718a.75.75 0 01.162.819A8.97 8.97 0 009 6a9 9 0 009 9 8.97 8.97 0 003.463-.69.75.75 0 01.981.98 10.503 10.503 0 01-9.694 6.46c-5.799 0-10.5-4.701-10.5-10.5 0-4.368 2.667-8.112 6.46-9.694a.75.75 0 01.818.162z" clipRule="evenodd" /></svg>;
const ApiIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
        <polyline points="14 2 14 8 20 8"></polyline>
        <line x1="9" y1="15" x2="15" y2="15"></line>
        <line x1="9" y1="18" x2="13" y2="18"></line>
    </svg>
);


export const Header: React.FC<HeaderProps> = ({ theme, setTheme, onApiKeyManagerOpen }) => {
    const toggleTheme = () => {
        setTheme(theme === 'light' ? 'dark' : 'light');
    };

    return (
        <header className="relative text-center p-6 border-b border-zinc-200/80 dark:border-zinc-800/80">
             <a
                href="https://www.facebook.com/DevMeDoAnDrOiD"
                target="_blank"
                rel="noopener noreferrer"
                className="group"
             >
                <h1 className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 group-hover:opacity-80 transition-opacity">
                    AdPro AI
                </h1>
                <p className="text-zinc-500 dark:text-zinc-400 mt-2 font-medium group-hover:text-zinc-600 dark:group-hover:text-zinc-300 transition-colors">by Mohamed Ayman MeDoAnDrOiD</p>
            </a>
            <p className="text-indigo-600/90 dark:text-indigo-400/90 mt-4 text-sm md:text-base max-w-2xl mx-auto">
              حوّل منتجك إلى حملة إعلانية سينمائية بلمسة زر.
            </p>

            <div className="absolute top-5 right-5 flex items-center gap-2">
                 <button
                    onClick={onApiKeyManagerOpen}
                    className="p-2 rounded-full text-zinc-600 dark:text-zinc-300 bg-zinc-200/50 dark:bg-zinc-800/50 hover:bg-zinc-300/70 dark:hover:bg-zinc-700/70 transition-colors"
                    aria-label="Manage API Keys"
                    title="إدارة مفاتيح API"
                >
                    <ApiIcon />
                </button>
                <button
                    onClick={toggleTheme}
                    className="p-2 rounded-full text-zinc-600 dark:text-zinc-300 bg-zinc-200/50 dark:bg-zinc-800/50 hover:bg-zinc-300/70 dark:hover:bg-zinc-700/70 transition-colors"
                    aria-label="Toggle theme"
                    title="تبديل الوضع"
                >
                    {theme === 'light' ? <MoonIcon /> : <SunIcon />}
                </button>
            </div>
        </header>
    );
};
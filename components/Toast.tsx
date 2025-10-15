import React from 'react';

export interface ToastProps {
    message: string;
    type: 'success' | 'error';
    onClose: () => void;
}

const SuccessIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6 text-green-400"><path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm13.36-1.814a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z" clipRule="evenodd" /></svg>
);

const ErrorIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6 text-red-400"><path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zm-1.72 6.97a.75.75 0 011.06 0L12 9.94l.72-.72a.75.75 0 111.06 1.06L13.06 11l.72.72a.75.75 0 11-1.06 1.06L12 12.06l-.72.72a.75.75 0 01-1.06-1.06L10.94 11l-.72-.72a.75.75 0 010-1.06z" clipRule="evenodd" /></svg>
);


const CloseIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5"><path fillRule="evenodd" d="M5.47 5.47a.75.75 0 011.06 0L12 10.94l5.47-5.47a.75.75 0 111.06 1.06L13.06 12l5.47 5.47a.75.75 0 11-1.06 1.06L12 13.06l-5.47 5.47a.75.75 0 01-1.06-1.06L10.94 12 5.47 6.53a.75.75 0 010-1.06z" clipRule="evenodd" /></svg>
);

export const Toast: React.FC<ToastProps> = ({ message, type, onClose }) => {
    const isSuccess = type === 'success';

    return (
        <div 
            className={`fixed bottom-5 right-5 z-50 flex items-center justify-between p-4 max-w-sm w-full rounded-xl shadow-2xl animate-fade-in-up
            ${isSuccess 
                ? 'bg-green-500/10 dark:bg-green-900/50 border border-green-500/30 text-green-800 dark:text-green-200' 
                : 'bg-red-500/10 dark:bg-red-900/50 border border-red-500/30 text-red-800 dark:text-red-200'
            } backdrop-blur-lg`}
            role="alert"
        >
            <div className="flex items-center">
                <div className="flex-shrink-0">
                    {isSuccess ? <SuccessIcon /> : <ErrorIcon />}
                </div>
                <div className="ms-3 text-sm font-medium">
                    {message}
                </div>
            </div>
             <button
                type="button"
                className={`-mx-1.5 -my-1.5 p-1.5 rounded-lg inline-flex items-center justify-center h-8 w-8
                 ${isSuccess 
                    ? 'hover:bg-green-500/20' 
                    : 'hover:bg-red-500/20'
                 } focus:ring-2 focus:ring-offset-2
                 ${isSuccess ? 'focus:ring-green-400' : 'focus:ring-red-400'}
                 transition-colors`}
                onClick={onClose}
                aria-label="Close"
            >
                <span className="sr-only">إغلاق</span>
                <CloseIcon />
            </button>
        </div>
    );
};
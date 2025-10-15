import React, { useState } from 'react';
import { ApiKey } from '../types';

interface ApiKeyManagerModalProps {
    isOpen: boolean;
    onClose: () => void;
    apiKeys: ApiKey[];
    setApiKeys: React.Dispatch<React.SetStateAction<ApiKey[]>>;
    selectedApiKeyName: string;
    setSelectedApiKeyName: (name: string) => void;
}

const CloseIcon = () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6"><path fillRule="evenodd" d="M5.47 5.47a.75.75 0 0 1 1.06 0L12 10.94l5.47-5.47a.75.75 0 1 1 1.06 1.06L13.06 12l5.47 5.47a.75.75 0 1 1-1.06 1.06L12 13.06l-5.47 5.47a.75.75 0 0 1-1.06-1.06L10.94 12 5.47 6.53a.75.75 0 0 1 0-1.06z" clipRule="evenodd" /></svg>;
const CheckCircleIcon = () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 text-green-400"><path fillRule="evenodd" d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm3.857-9.809a.75.75 0 0 0-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 1 0-1.06 1.061l2.5 2.5a.75.75 0 0 0 1.137-.089l4-5.5Z" clipRule="evenodd" /></svg>;
const TrashIcon = () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5"><path fillRule="evenodd" d="M8.75 1A2.75 2.75 0 0 0 6 3.75v.443c-.795.077-1.58.22-2.365.468a.75.75 0 1 0 .53 1.402c.822-.262 1.66-.422 2.535-.468v6.25A2.75 2.75 0 0 0 8.75 14h2.5A2.75 2.75 0 0 0 14 11.25v-6.25c.875.046 1.713.206 2.535.468a.75.75 0 1 0 .53-1.402c-.785-.248-1.57-.39-2.365-.468V3.75A2.75 2.75 0 0 0 11.25 1h-2.5ZM10 4c.84 0 1.673.093 2.5.275V11.25a1.25 1.25 0 0 1-1.25 1.25h-2.5A1.25 1.25 0 0 1 7.5 11.25V4.275C8.327 4.093 9.16 4 10 4Z" clipRule="evenodd" /></svg>;

export const ApiKeyManagerModal: React.FC<ApiKeyManagerModalProps> = ({
    isOpen,
    onClose,
    apiKeys,
    setApiKeys,
    selectedApiKeyName,
    setSelectedApiKeyName,
}) => {
    const [newKeyName, setNewKeyName] = useState('');
    const [newKeyValue, setNewKeyValue] = useState('');

    const handleAddKey = () => {
        if (!newKeyName.trim() || !newKeyValue.trim()) {
            alert('الرجاء إدخال اسم وقيمة للمفتاح.');
            return;
        }
        if (newKeyName.trim().toLowerCase() === 'default') {
            alert('لا يمكن استخدام اسم "Default". الرجاء اختيار اسم آخر.');
            return;
        }
        if (apiKeys.some(k => k.name.toLowerCase() === newKeyName.trim().toLowerCase())) {
            alert('مفتاح بنفس هذا الاسم موجود بالفعل.');
            return;
        }

        setApiKeys(prev => [...prev, { name: newKeyName.trim(), key: newKeyValue.trim() }]);
        setNewKeyName('');
        setNewKeyValue('');
    };

    const handleDeleteKey = (keyNameToDelete: string) => {
        if (window.confirm(`هل أنت متأكد من حذف مفتاح "${keyNameToDelete}"؟`)) {
            setApiKeys(prev => prev.filter(k => k.name !== keyNameToDelete));
            if (selectedApiKeyName === keyNameToDelete) {
                setSelectedApiKeyName('Default');
            }
        }
    };
    
    const maskApiKey = (key: string) => `${key.substring(0, 4)}...${key.substring(key.length - 4)}`;

    if (!isOpen) return null;

    const allKeys = [{ name: 'Default', key: 'المفتاح المدمج بالتطبيق' }, ...apiKeys];

    return (
        <div 
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md animate-fade-in"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-labelledby="apiKeyDialogLabel"
        >
            <div 
                className="bg-zinc-100/90 dark:bg-zinc-900/90 backdrop-blur-xl rounded-2xl w-full max-w-lg m-4 max-h-[90vh] border border-zinc-300/30 dark:border-zinc-700/50 shadow-2xl flex flex-col"
                onClick={e => e.stopPropagation()}
            >
                {/* Header */}
                <div className="flex justify-between items-center p-4 border-b border-zinc-300/50 dark:border-zinc-700/50">
                    <h3 id="apiKeyDialogLabel" className="text-xl font-bold text-zinc-800 dark:text-zinc-200">إدارة مفاتيح API</h3>
                    <button onClick={onClose} className="p-1 rounded-full text-zinc-500 hover:bg-zinc-300/50 dark:hover:bg-zinc-700/50 transition-colors" aria-label="Close">
                        <CloseIcon />
                    </button>
                </div>

                {/* Key List */}
                <div className="p-4 overflow-y-auto flex-grow">
                    <div className="flex flex-col gap-3">
                        {allKeys.map(({ name, key }) => (
                            <div 
                                key={name}
                                className={`flex items-center gap-3 p-3 rounded-lg border-2 transition-all ${selectedApiKeyName === name ? 'border-indigo-500 bg-indigo-500/10' : 'border-transparent bg-zinc-200/50 dark:bg-zinc-800/40'}`}
                            >
                                <div className="flex-grow">
                                    <p className="font-bold text-zinc-800 dark:text-zinc-200">{name}</p>
                                    <p className="text-xs text-zinc-500 dark:text-zinc-400 font-mono">{name === 'Default' ? key : maskApiKey(key)}</p>
                                </div>
                                {selectedApiKeyName === name ? (
                                    <div className="flex items-center gap-2 text-green-600 dark:text-green-400">
                                        <CheckCircleIcon />
                                        <span className="text-sm font-semibold">مُفعّل</span>
                                    </div>
                                ) : (
                                    <button 
                                        onClick={() => setSelectedApiKeyName(name)} 
                                        className="py-1 px-3 text-xs font-bold text-indigo-700 dark:text-indigo-300 bg-indigo-500/10 hover:bg-indigo-500/20 rounded-md transition-colors"
                                    >
                                        تفعيل
                                    </button>
                                )}
                                {name !== 'Default' && (
                                     <button 
                                        onClick={() => handleDeleteKey(name)} 
                                        className="p-2 text-zinc-500 hover:text-red-500 hover:bg-red-500/10 rounded-full transition-colors"
                                        aria-label={`Delete key ${name}`}
                                        title="حذف المفتاح"
                                    >
                                        <TrashIcon />
                                    </button>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
                
                {/* Add New Key Form */}
                <div className="p-4 border-t border-zinc-300/50 dark:border-zinc-700/50 bg-zinc-200/30 dark:bg-zinc-800/20">
                     <h4 className="font-bold text-zinc-800 dark:text-zinc-200 mb-2">إضافة مفتاح جديد</h4>
                     <div className="flex flex-col md:flex-row gap-2">
                        <input 
                            type="text"
                            value={newKeyName}
                            onChange={e => setNewKeyName(e.target.value)}
                            placeholder="اسم المفتاح (مثال: My Key)"
                            className="flex-grow p-2 bg-white/50 dark:bg-zinc-900/50 border border-zinc-300 dark:border-zinc-700 rounded-md focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 transition"
                        />
                         <input 
                            type="password"
                            value={newKeyValue}
                            onChange={e => setNewKeyValue(e.target.value)}
                            placeholder="قيمة المفتاح AIza..."
                            className="flex-grow p-2 bg-white/50 dark:bg-zinc-900/50 border border-zinc-300 dark:border-zinc-700 rounded-md focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 transition"
                        />
                        <button 
                            onClick={handleAddKey}
                            className="px-4 py-2 bg-indigo-600 text-white font-semibold rounded-md hover:bg-indigo-500 transition-colors disabled:bg-zinc-400"
                        >
                            إضافة
                        </button>
                     </div>
                </div>
            </div>
        </div>
    );
};
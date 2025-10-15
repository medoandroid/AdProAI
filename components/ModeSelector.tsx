
import React from 'react';
import { WorkMode } from '../types';

interface ModeSelectorProps {
    selectedMode: WorkMode;
    onSelectMode: (mode: WorkMode) => void;
}

const modes = [
    { id: WorkMode.SmartAutomatic, label: 'الوضع التلقائي الذكي' },
    { id: WorkMode.IntegratedCampaign, label: 'الوضع المتكامل للحملات' },
    { id: WorkMode.CreativeText, label: 'الوضع النصي الإبداعي' },
];

export const ModeSelector: React.FC<ModeSelectorProps> = ({ selectedMode, onSelectMode }) => {
    return (
        <div>
            <h2 className="text-lg font-bold text-indigo-300 mb-2">2. اختر وضع العمل</h2>
            <div className="grid grid-cols-1 gap-3">
                {modes.map((mode) => (
                    <button
                        key={mode.id}
                        onClick={() => onSelectMode(mode.id)}
                        className={`text-right w-full p-3 rounded-lg border-2 transition-all duration-200 ${
                            selectedMode === mode.id
                                ? 'bg-indigo-600 border-indigo-500 text-white font-bold'
                                : 'bg-gray-700/50 border-gray-600 text-gray-300 hover:bg-gray-700 hover:border-gray-500'
                        }`}
                    >
                        {mode.label}
                    </button>
                ))}
            </div>
        </div>
    );
};

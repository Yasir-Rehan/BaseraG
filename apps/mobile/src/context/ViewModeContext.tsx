import React, { createContext, useContext, useState, ReactNode } from 'react';

interface ViewModeContextType {
    isHostView: boolean;
    toggleViewMode: () => void;
}

const ViewModeContext = createContext<ViewModeContextType | undefined>(undefined);

export const ViewModeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [isHostView, setIsHostView] = useState(false);

    const toggleViewMode = () => {
        setIsHostView(prev => !prev);
    };

    return (
        <ViewModeContext.Provider value={{ isHostView, toggleViewMode }}>
            {children}
        </ViewModeContext.Provider>
    );
};

export const useViewMode = () => {
    const context = useContext(ViewModeContext);
    if (!context) {
        throw new Error('useViewMode must be used within a ViewModeProvider');
    }
    return context;
};

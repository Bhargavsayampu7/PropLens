'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { InvestorInput, MicroMarketScore } from '@/types';

interface AppState {
    investorInput: InvestorInput | null;
    scoreResult: MicroMarketScore | null;
    isLoading: boolean;
}

interface AppContextType extends AppState {
    setInvestorInput: (input: InvestorInput) => void;
    setScoreResult: (result: MicroMarketScore) => void;
    setIsLoading: (loading: boolean) => void;
    reset: () => void;
}

const defaultState: AppState = {
    investorInput: null,
    scoreResult: null,
    isLoading: false,
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
    const [state, setState] = useState<AppState>(defaultState);

    const setInvestorInput = (input: InvestorInput) => {
        setState(prev => ({ ...prev, investorInput: input }));
    };

    const setScoreResult = (result: MicroMarketScore) => {
        setState(prev => ({ ...prev, scoreResult: result }));
    };

    const setIsLoading = (loading: boolean) => {
        setState(prev => ({ ...prev, isLoading: loading }));
    };

    const reset = () => {
        setState(defaultState);
    };

    return (
        <AppContext.Provider
            value={{
                ...state,
                setInvestorInput,
                setScoreResult,
                setIsLoading,
                reset,
            }}
        >
            {children}
        </AppContext.Provider>
    );
}

export function useApp() {
    const context = useContext(AppContext);
    if (context === undefined) {
        throw new Error('useApp must be used within an AppProvider');
    }
    return context;
}

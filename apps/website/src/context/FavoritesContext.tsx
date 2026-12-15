"use client";

import React, { createContext, useCallback, useContext, useMemo, useSyncExternalStore, ReactNode } from "react";

interface FavoritesContextType {
    favorites: string[];
    addFavorite: (id: string) => void;
    removeFavorite: (id: string) => void;
    isFavorite: (id: string) => boolean;
    toggleFavorite: (id: string) => void;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

const STORAGE_KEY = "basera:favorites";
const listeners = new Set<() => void>();
let memory = "[]"; // used when storage is blocked (e.g. private mode)

const read = () => {
    try {
        return localStorage.getItem(STORAGE_KEY) ?? "[]";
    } catch {
        return memory;
    }
};

const parse = (raw: string): string[] => {
    try {
        const value = JSON.parse(raw);
        return Array.isArray(value) ? value.filter((id) => typeof id === "string") : [];
    } catch {
        return [];
    }
};

const write = (ids: string[]) => {
    memory = JSON.stringify(ids);
    try {
        localStorage.setItem(STORAGE_KEY, memory);
    } catch {
        // keep the in-memory copy
    }
    listeners.forEach((notify) => notify());
};

const subscribe = (notify: () => void) => {
    listeners.add(notify);
    window.addEventListener("storage", notify);
    return () => {
        listeners.delete(notify);
        window.removeEventListener("storage", notify);
    };
};

export const FavoritesProvider = ({ children }: { children: ReactNode }) => {
    const raw = useSyncExternalStore(subscribe, read, () => "[]");
    const favorites = useMemo(() => parse(raw), [raw]);

    const addFavorite = useCallback((id: string) => {
        const ids = parse(read());
        if (!ids.includes(id)) write([...ids, id]);
    }, []);

    const removeFavorite = useCallback((id: string) => {
        write(parse(read()).filter((fav) => fav !== id));
    }, []);

    const toggleFavorite = useCallback((id: string) => {
        const ids = parse(read());
        write(ids.includes(id) ? ids.filter((fav) => fav !== id) : [...ids, id]);
    }, []);

    const isFavorite = useCallback((id: string) => favorites.includes(id), [favorites]);

    return (
        <FavoritesContext.Provider value={{ favorites, addFavorite, removeFavorite, isFavorite, toggleFavorite }}>
            {children}
        </FavoritesContext.Provider>
    );
};

export const useFavorites = () => {
    const context = useContext(FavoritesContext);
    if (!context) {
        throw new Error("useFavorites must be used within a FavoritesProvider");
    }
    return context;
};

export default FavoritesContext;

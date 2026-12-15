import { useSyncExternalStore } from "react";

const pad = (n: number) => String(n).padStart(2, "0");

const toISODate = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

/** Local Date for a YYYY-MM-DD string at the given hour. */
export const toDate = (isoDate: string, hour = 0) => {
    const [y, m, d] = isoDate.split("-").map(Number);
    return new Date(y, m - 1, d, hour);
};

export const addDays = (isoDate: string, days: number) => {
    const d = toDate(isoDate);
    d.setDate(d.getDate() + days);
    return toISODate(d);
};

export const isISODate = (value: string | null): value is string =>
    !!value && /^\d{4}-\d{2}-\d{2}$/.test(value) && toISODate(toDate(value)) === value;

export const formatDay = (d: Date) =>
    d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });

export const formatTime = (d: Date) =>
    d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });

const subscribe = (onChange: () => void) => {
    const timer = setInterval(onChange, 60_000);
    return () => clearInterval(timer);
};
const getSnapshot = () => {
    const now = new Date();
    return `${toISODate(now)}T${now.getHours()}`;
};
const getServerSnapshot = () => null;

/** The visitor's local date and hour, or null while server rendering. */
export function useToday() {
    const snapshot = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
    if (!snapshot) return null;
    const [date, hour] = snapshot.split("T");
    return { date, hour: Number(hour) };
}

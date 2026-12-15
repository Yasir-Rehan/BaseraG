"use client";

import React, { Suspense, useState } from "react";
import { notFound, useParams, useSearchParams } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { FARMHOUSES, type Farmhouse } from "@/data/farmhouses";
import { DURATIONS, SERVICE_FEE, formatINR, stayPrice } from "@/lib/listing";
import { addDays, formatDay, formatTime, isISODate, toDate, useToday } from "@/lib/useToday";
import { cn } from "@/lib/utils";
import { ArrowLeft, ArrowRight, Calendar, Clock, Info } from "lucide-react";

const HOURS = Array.from({ length: 24 }, (_, i) => i);
const DEFAULT_HOUR = 12;
const MAX_GUESTS = 50;

const CTA = "flex h-14 w-full items-center justify-center rounded-full bg-[#FF385C] text-lg font-bold text-white transition-colors hover:bg-[#E31C5F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF385C] disabled:cursor-not-allowed disabled:opacity-50";
const CHOICE = "shrink-0 rounded-xl font-semibold transition-colors";
const SELECTED = "bg-neutral-900 text-white";
const UNSELECTED = "bg-neutral-100 text-neutral-700 hover:bg-neutral-200";
const BACK = "flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-neutral-200/60 transition-colors hover:bg-neutral-200";

const Row = ({ label, value }: { label: string; value: string }) => (
    <div className="flex justify-between gap-4">
        <dt className="text-neutral-600">{label}</dt>
        <dd className="text-right font-semibold text-neutral-900">{value}</dd>
    </div>
);

function BookingForm({ farmhouse }: { farmhouse: Farmhouse }) {
    const params = useSearchParams();
    const now = useToday();

    const paramDate = params.get("date");
    const paramDuration = Number(params.get("duration"));
    const paramGuests = Number(params.get("guests"));
    const guests = Number.isInteger(paramGuests) && paramGuests >= 1 && paramGuests <= MAX_GUESTS ? paramGuests : 1;

    const [step, setStep] = useState<"details" | "payment">("details");
    const [pickedDate, setPickedDate] = useState(isISODate(paramDate) ? paramDate : "");
    const [pickedHour, setPickedHour] = useState(DEFAULT_HOUR);
    const [duration, setDuration] = useState<number>(DURATIONS.find((d) => d === paramDuration) ?? DURATIONS[0]);
    const [showNotice, setShowNotice] = useState(false);

    // Dates depend on the visitor's clock, so they only render in the browser.
    if (!now) return <div className="min-h-[480px]" aria-busy="true" />;

    const date = pickedDate >= now.date ? pickedDate : addDays(now.date, 1);
    const availableHours = HOURS.filter((h) => date !== now.date || h > now.hour);
    const hour = availableHours.includes(pickedHour) ? pickedHour : availableHours[0];
    const dateOptions = Array.from({ length: 14 }, (_, i) => addDays(now.date, i));

    const checkIn = hour === undefined ? null : toDate(date, hour);
    const checkOut = hour === undefined ? null : toDate(date, hour + duration);

    const stayCost = stayPrice(farmhouse, duration);
    const total = stayCost + SERVICE_FEE;
    const advance = total * 0.5;

    const goTo = (next: "details" | "payment") => {
        setStep(next);
        setShowNotice(false);
        window.scrollTo({ top: 0 });
    };

    return (
        <>
            <div className="mb-6 flex items-center gap-4 md:mb-8">
                {step === "payment" ? (
                    <button type="button" onClick={() => goTo("details")} aria-label="Back to stay details" className={BACK}>
                        <ArrowLeft className="h-5 w-5" />
                    </button>
                ) : (
                    <Link href={`/properties/${farmhouse.id}`} aria-label={`Back to ${farmhouse.name}`} className={BACK}>
                        <ArrowLeft className="h-5 w-5" />
                    </Link>
                )}
                <div>
                    <h1 className="text-2xl font-bold text-neutral-900">{step === "details" ? "Choose your dates" : "Review and pay"}</h1>
                    <p className="text-neutral-600">{farmhouse.name}</p>
                </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-3 lg:gap-8">
                <div className="min-w-0 rounded-2xl border border-neutral-200 bg-white p-5 md:p-6 lg:col-span-2">
                    {step === "details" || !checkIn || !checkOut ? (
                        <div className="space-y-8">
                            <section>
                                <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-neutral-900">
                                    <Calendar className="h-5 w-5 text-[#FF385C]" /> Check-in date
                                </h2>
                                <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
                                    {dateOptions.map((option) => {
                                        const d = toDate(option);
                                        return (
                                            <button
                                                key={option}
                                                type="button"
                                                aria-pressed={option === date}
                                                onClick={() => setPickedDate(option)}
                                                className={cn(CHOICE, "w-16 py-2.5 text-center", option === date ? SELECTED : UNSELECTED)}
                                            >
                                                <span className="block text-xs font-medium">{d.toLocaleDateString("en-GB", { weekday: "short" })}</span>
                                                <span className="block text-lg font-bold">{d.getDate()}</span>
                                                <span className="block text-xs font-medium">{d.toLocaleDateString("en-GB", { month: "short" })}</span>
                                            </button>
                                        );
                                    })}
                                </div>
                                <label className="mt-3 flex flex-wrap items-center gap-3 text-sm text-neutral-600">
                                    Or pick another date
                                    <input
                                        type="date"
                                        value={date}
                                        min={now.date}
                                        onChange={(e) => setPickedDate(e.target.value)}
                                        className="h-11 rounded-xl border border-neutral-300 bg-white px-3 font-semibold text-neutral-900"
                                    />
                                </label>
                            </section>

                            <section>
                                <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-neutral-900">
                                    <Clock className="h-5 w-5 text-[#FF385C]" /> Check-in time
                                </h2>
                                <div ref={centerSelected} className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
                                    {availableHours.map((h) => (
                                        <button
                                            key={h}
                                            type="button"
                                            aria-pressed={h === hour}
                                            onClick={() => setPickedHour(h)}
                                            className={cn(CHOICE, "h-11 px-4", h === hour ? SELECTED : UNSELECTED)}
                                        >
                                            {formatTime(toDate(date, h))}
                                        </button>
                                    ))}
                                </div>
                                {hour === undefined && (
                                    <p className="text-sm text-neutral-600">No check-in times left today. Please pick another date.</p>
                                )}
                            </section>

                            <section>
                                <h2 className="mb-4 text-lg font-bold text-neutral-900">Duration</h2>
                                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                                    {DURATIONS.map((hours) => (
                                        <button
                                            key={hours}
                                            type="button"
                                            aria-pressed={duration === hours}
                                            onClick={() => setDuration(hours)}
                                            className={cn(CHOICE, "h-11", duration === hours ? SELECTED : UNSELECTED)}
                                        >
                                            {hours} hours
                                        </button>
                                    ))}
                                </div>
                            </section>

                            {checkIn && checkOut && (
                                <div className="flex items-center justify-between gap-3 rounded-xl bg-neutral-50 p-4">
                                    <div>
                                        <p className="text-xs text-neutral-600">Check-in</p>
                                        <p className="font-bold text-neutral-900">{formatDay(checkIn)}</p>
                                        <p className="text-sm text-neutral-600">{formatTime(checkIn)}</p>
                                    </div>
                                    <ArrowRight className="h-5 w-5 shrink-0 text-neutral-400" />
                                    <div className="text-right">
                                        <p className="text-xs text-neutral-600">Check-out</p>
                                        <p className="font-bold text-neutral-900">{formatDay(checkOut)}</p>
                                        <p className="text-sm text-neutral-600">{formatTime(checkOut)}</p>
                                    </div>
                                </div>
                            )}

                            <button type="button" disabled={!checkIn} onClick={() => goTo("payment")} className={CTA}>
                                Review booking
                            </button>
                        </div>
                    ) : (
                        <>
                            <dl className="space-y-4">
                                <Row label="Check-in" value={`${formatDay(checkIn)}, ${formatTime(checkIn)}`} />
                                <Row label="Check-out" value={`${formatDay(checkOut)}, ${formatTime(checkOut)}`} />
                                <Row label="Duration" value={`${duration} hours`} />
                                <Row label="Guests" value={String(guests)} />
                                <Row label="Stay" value={formatINR(stayCost)} />
                                <Row label="Service fee" value={formatINR(SERVICE_FEE)} />
                                <div className="flex justify-between gap-4 border-t border-neutral-200 pt-4 text-lg font-bold text-neutral-900">
                                    <dt>Total</dt>
                                    <dd>{formatINR(total)}</dd>
                                </div>
                                <div className="flex justify-between gap-4 rounded-xl bg-[#FFF0F3] p-4 font-semibold text-neutral-900">
                                    <dt>Advance to pay now (50%)</dt>
                                    <dd>{formatINR(advance)}</dd>
                                </div>
                            </dl>

                            {/* No payment backend yet: say so instead of confirming a booking that doesn't exist. */}
                            <div role="status" className="mt-6">
                                {showNotice && (
                                    <div className="mb-4 flex gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
                                        <Info className="h-5 w-5 shrink-0" />
                                        <p>Online payment isn&apos;t available yet. You haven&apos;t been charged, and these dates aren&apos;t held for you.</p>
                                    </div>
                                )}
                            </div>

                            <button type="button" onClick={() => setShowNotice(true)} className={CTA}>
                                Pay {formatINR(advance)}
                            </button>
                            <button type="button" onClick={() => goTo("details")} className="mt-2 h-11 w-full text-sm font-medium text-neutral-600 transition-colors hover:text-neutral-900">
                                Edit details
                            </button>
                        </>
                    )}
                </div>

                <aside className="min-w-0">
                    <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white lg:sticky lg:top-28">
                        <img src={farmhouse.images[0]} alt={farmhouse.name} className="h-40 w-full bg-neutral-200 object-cover" />
                        <div className="p-4">
                            <h2 className="font-bold text-neutral-900">{farmhouse.name}</h2>
                            <p className="mb-3 text-sm text-neutral-600">{farmhouse.location}</p>
                            <dl className="space-y-2 border-t border-neutral-200 pt-3 text-sm">
                                <Row label="Guests" value={String(guests)} />
                                <Row label={`Total for ${duration} hours`} value={formatINR(total)} />
                            </dl>
                        </div>
                    </div>
                </aside>
            </div>
        </>
    );
}

// Scrolls a chip row sideways so the selected option starts in view.
const centerSelected = (row: HTMLDivElement | null) => {
    const chip = row?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (row && chip) row.scrollLeft += chip.getBoundingClientRect().left - row.getBoundingClientRect().left - row.clientWidth / 2 + chip.offsetWidth / 2;
};

export default function BookingPage() {
    const { id } = useParams<{ id: string }>();
    const farmhouse = FARMHOUSES.find((f) => f.id === id);

    if (!farmhouse) {
        return notFound();
    }

    return (
        <main className="min-h-screen bg-neutral-50 font-inter">
            <Navbar />
            <div className="container mx-auto max-w-5xl px-4 pb-16 pt-28 lg:px-8">
                <Suspense fallback={<div className="min-h-[480px]" aria-busy="true" />}>
                    <BookingForm farmhouse={farmhouse} />
                </Suspense>
            </div>
        </main>
    );
}

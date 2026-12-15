"use client";

import React, { useEffect, useRef, useState } from "react";
import { useParams, notFound } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PropertyCard from "@/components/PropertyCard";
import { FARMHOUSES } from "@/data/farmhouses";
import { useFavorites } from "@/context/FavoritesContext";
import { DURATIONS, SERVICE_FEE, formatINR, peaceScore, stayPrice } from "@/lib/listing";
import { addDays, formatDay, formatTime, toDate, useToday } from "@/lib/useToday";
import { cn } from "@/lib/utils";
import { Calendar, CheckCircle2, Heart, Images, MapPin, Minus, Plus, Share2, ShieldCheck, Star, X } from "lucide-react";

const CHECK_IN_HOUR = 12;
const MAX_GUESTS = 50;

const CTA = "inline-flex items-center justify-center rounded-full bg-[#FF385C] font-bold text-white transition-colors hover:bg-[#E31C5F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF385C]";
const STEPPER = "flex h-11 w-11 items-center justify-center rounded-full border border-neutral-300 transition-colors hover:border-neutral-900 disabled:opacity-40";
const ACTION = "flex h-11 items-center gap-2 rounded-full px-3 text-sm font-medium transition-colors hover:bg-neutral-100";

const initials = (name: string) => name.split(" ").map((part) => part[0]).slice(0, 2).join("");

const Gallery = ({ images, name, onClose }: { images: string[]; name: string; onClose: () => void }) => {
    const ref = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        const dialog = ref.current;
        const previous = document.body.style.overflow;
        dialog?.showModal();
        document.body.style.overflow = "hidden";
        return () => {
            document.body.style.overflow = previous;
            dialog?.close();
        };
    }, []);

    return (
        <dialog
            ref={ref}
            onCancel={(e) => { e.preventDefault(); onClose(); }}
            aria-label={`Photos of ${name}`}
            className="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-black text-white"
        >
            <div className="sticky top-0 z-10 flex items-center justify-between bg-black p-4">
                <h2 className="text-xl font-bold">{name}</h2>
                <button type="button" onClick={onClose} aria-label="Close photos" className="rounded-full bg-white/10 p-2.5 hover:bg-white/20">
                    <X className="h-6 w-6" />
                </button>
            </div>
            <div className="container mx-auto grid grid-cols-1 gap-4 px-4 pb-8 md:grid-cols-2">
                {images.map((img, idx) => (
                    <img key={img} src={img} alt={`${name}, photo ${idx + 1} of ${images.length}`} className="w-full rounded-xl" />
                ))}
            </div>
        </dialog>
    );
};

export default function PropertyDetailsPage() {
    const { id } = useParams<{ id: string }>();
    const farmhouse = FARMHOUSES.find((f) => f.id === id);

    const today = useToday();
    const { isFavorite, toggleFavorite } = useFavorites();
    const [duration, setDuration] = useState<number>(DURATIONS[0]);
    const [guests, setGuests] = useState(2);
    const [pickedDate, setPickedDate] = useState("");
    const [showAllPhotos, setShowAllPhotos] = useState(false);
    const [shareMessage, setShareMessage] = useState("");

    if (!farmhouse) {
        return notFound();
    }

    const saved = isFavorite(farmhouse.id);
    const stayCost = stayPrice(farmhouse, duration);
    const total = stayCost + SERVICE_FEE;
    const similarProperties = FARMHOUSES.filter((f) => f.id !== id).slice(0, 3);

    const date = today ? (pickedDate >= today.date ? pickedDate : addDays(today.date, 1)) : "";
    const checkIn = date ? toDate(date, CHECK_IN_HOUR) : null;
    const checkOut = date ? toDate(date, CHECK_IN_HOUR + duration) : null;
    const bookHref = `/properties/${farmhouse.id}/book?${new URLSearchParams({
        ...(date && { date }),
        duration: String(duration),
        guests: String(guests),
    })}`;

    const sidePhotos = farmhouse.images.slice(1, 5);
    const hiddenPhotos = farmhouse.images.length - 1 - sidePhotos.length;

    const handleShare = async () => {
        const url = window.location.href;
        try {
            if (navigator.share) {
                await navigator.share({ title: farmhouse.name, url });
                return;
            }
            await navigator.clipboard.writeText(url);
            setShareMessage("Link copied");
        } catch (error) {
            if (error instanceof DOMException && error.name === "AbortError") return;
            setShareMessage("Couldn’t copy link");
        }
        setTimeout(() => setShareMessage(""), 2500);
    };

    return (
        <main className="min-h-screen bg-white pb-20 font-inter lg:pb-0">
            <Navbar />

            {showAllPhotos && (
                <Gallery images={farmhouse.images} name={farmhouse.name} onClose={() => setShowAllPhotos(false)} />
            )}

            <section className="container mx-auto px-4 pt-24 lg:px-8">
                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-5">
                    <div>
                        <h1 className="mb-2 text-2xl font-bold text-neutral-900 md:text-3xl">{farmhouse.name}</h1>
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-neutral-600">
                            <span className="flex items-center gap-1">
                                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                                <span className="font-bold text-neutral-900">{peaceScore(farmhouse.rating)}/10</span> Peace Score
                            </span>
                            <span className="flex items-center gap-1">
                                <MapPin className="h-4 w-4 text-[#FF385C]" />
                                {farmhouse.location}
                            </span>
                        </div>
                    </div>
                    <div className="-ml-3 flex items-center gap-1 md:ml-0">
                        <button type="button" onClick={handleShare} className={ACTION}>
                            <Share2 className="h-4 w-4" />
                            <span aria-live="polite">{shareMessage || "Share"}</span>
                        </button>
                        <button type="button" onClick={() => toggleFavorite(farmhouse.id)} aria-pressed={saved} className={ACTION}>
                            <Heart className={cn("h-4 w-4", saved && "fill-[#FF385C] text-[#FF385C]")} />
                            {saved ? "Saved" : "Save"}
                        </button>
                    </div>
                </div>

                <div className={cn("relative grid h-[280px] grid-rows-1 gap-2 overflow-hidden rounded-2xl md:h-[480px]", sidePhotos.length > 0 && "md:grid-cols-2")}>
                    <button type="button" onClick={() => setShowAllPhotos(true)} aria-label={`Open photos of ${farmhouse.name}`} className="group min-h-0 overflow-hidden">
                        <img src={farmhouse.images[0]} alt={farmhouse.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    </button>
                    {sidePhotos.length > 0 && (
                        <div className={cn("hidden min-h-0 gap-2 md:grid", sidePhotos.length > 1 ? "grid-rows-2" : "grid-rows-1", sidePhotos.length > 2 && "grid-cols-2")}>
                            {sidePhotos.map((img, idx) => (
                                <button
                                    key={img}
                                    type="button"
                                    onClick={() => setShowAllPhotos(true)}
                                    aria-label={`Open photo ${idx + 2} of ${farmhouse.name}`}
                                    className={cn("group relative min-h-0 overflow-hidden", sidePhotos.length === 3 && idx === 0 && "col-span-2")}
                                >
                                    <img src={img} alt="" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                                    {idx === sidePhotos.length - 1 && hiddenPhotos > 0 && (
                                        <span className="absolute inset-0 flex items-center justify-center bg-black/50 text-lg font-bold text-white">+{hiddenPhotos} more</span>
                                    )}
                                </button>
                            ))}
                        </div>
                    )}
                    <button
                        type="button"
                        onClick={() => setShowAllPhotos(true)}
                        className="absolute bottom-4 right-4 flex h-11 items-center gap-2 rounded-full border border-neutral-200 bg-white px-4 text-sm font-medium text-neutral-900 shadow-md transition-colors hover:bg-neutral-50"
                    >
                        <Images className="h-4 w-4" />
                        Show all photos
                    </button>
                </div>
            </section>

            <div className="container mx-auto grid gap-10 px-4 py-8 lg:grid-cols-3 lg:gap-12 lg:px-8">
                <div className="min-w-0 divide-y divide-neutral-200 lg:col-span-2 [&>section]:py-8 [&>section:first-child]:pt-0">
                    <section className="flex items-center justify-between gap-4">
                        <div>
                            <h2 className="mb-1 text-xl font-semibold text-neutral-900">
                                Entire {farmhouse.type} hosted by {farmhouse.owner.name}
                            </h2>
                            <p className="text-neutral-600">
                                {farmhouse.bedrooms} bedrooms · {farmhouse.bathrooms} {farmhouse.bathrooms === 1 ? "bathroom" : "bathrooms"} · {farmhouse.area.toLocaleString("en-IN")} sq ft
                            </p>
                        </div>
                        <div aria-hidden="true" className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-neutral-800 text-lg font-semibold text-white">
                            {initials(farmhouse.owner.name)}
                        </div>
                    </section>

                    <section className="space-y-5">
                        {[
                            { icon: ShieldCheck, title: "Basera Verified", text: "This property has been inspected and verified by our team." },
                            { icon: Calendar, title: "Free cancellation", text: "Cancel up to 48 hours before check-in for a full refund." },
                        ].map(({ icon: Icon, title, text }) => (
                            <div key={title} className="flex gap-4">
                                <div className="h-fit rounded-xl bg-neutral-100 p-3">
                                    <Icon className="h-6 w-6 text-[#FF385C]" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-neutral-900">{title}</h3>
                                    <p className="text-sm text-neutral-600">{text}</p>
                                </div>
                            </div>
                        ))}
                    </section>

                    <section>
                        <h2 className="mb-4 text-xl font-semibold text-neutral-900">About this place</h2>
                        <p className="max-w-[70ch] leading-relaxed text-neutral-600">{farmhouse.description}</p>
                    </section>

                    <section>
                        <h2 className="mb-4 text-xl font-semibold text-neutral-900">What this place offers</h2>
                        <ul className="grid grid-cols-2 gap-x-4">
                            {farmhouse.amenities.map((amenity) => (
                                <li key={amenity} className="flex items-center gap-3 py-3 text-neutral-700">
                                    <CheckCircle2 className="h-5 w-5 shrink-0 text-neutral-600" />
                                    {amenity}
                                </li>
                            ))}
                        </ul>
                    </section>

                    <section>
                        <h2 className="mb-4 text-xl font-semibold text-neutral-900">Where you&apos;ll be</h2>
                        <iframe
                            title={`Map of ${farmhouse.location}`}
                            src={`https://www.google.com/maps?q=${encodeURIComponent(farmhouse.location)}&z=12&output=embed`}
                            className="aspect-[4/3] w-full rounded-2xl border border-neutral-200 bg-neutral-100 md:aspect-[16/9]"
                            allowFullScreen
                            loading="lazy"
                        />
                        <p className="mt-4 font-semibold text-neutral-900">{farmhouse.location}</p>
                    </section>
                </div>

                <aside className="min-w-0">
                    <div className="sticky top-24 rounded-2xl border border-neutral-200 bg-white p-5 shadow-lg md:p-6">
                        <p className="mb-5 flex items-baseline gap-1">
                            <span className="text-2xl font-bold text-neutral-900">{formatINR(stayCost)}</span>
                            <span className="text-neutral-600">/ {duration} hours</span>
                        </p>

                        <div className="mb-4 rounded-xl border border-neutral-300">
                            <div className="grid grid-cols-2 divide-x divide-neutral-300 border-b border-neutral-300">
                                <div className="min-w-0 p-3">
                                    <label htmlFor="check-in" className="text-xs font-semibold text-neutral-600">Check-in</label>
                                    <input
                                        id="check-in"
                                        type="date"
                                        value={date}
                                        min={today?.date}
                                        onChange={(e) => setPickedDate(e.target.value)}
                                        className="block w-full min-w-0 bg-transparent font-semibold text-neutral-900"
                                    />
                                    <p className="min-h-5 text-xs text-neutral-600">{checkIn && formatTime(checkIn)}</p>
                                </div>
                                <div className="min-w-0 p-3">
                                    <p className="text-xs font-semibold text-neutral-600">Check-out</p>
                                    <p className="min-h-6 font-semibold text-neutral-900">{checkOut && formatDay(checkOut)}</p>
                                    <p className="min-h-5 text-xs text-neutral-600">{checkOut && formatTime(checkOut)}</p>
                                </div>
                            </div>
                            <div className="flex items-center justify-between p-3">
                                <div>
                                    <p className="text-xs font-semibold text-neutral-600">Guests</p>
                                    <p aria-live="polite" className="font-semibold text-neutral-900">{guests} {guests === 1 ? "guest" : "guests"}</p>
                                </div>
                                <div className="flex items-center gap-2">
                                    <button type="button" aria-label="Remove a guest" disabled={guests <= 1} onClick={() => setGuests(guests - 1)} className={STEPPER}>
                                        <Minus className="h-4 w-4" />
                                    </button>
                                    <button type="button" aria-label="Add a guest" disabled={guests >= MAX_GUESTS} onClick={() => setGuests(guests + 1)} className={STEPPER}>
                                        <Plus className="h-4 w-4" />
                                    </button>
                                </div>
                            </div>
                        </div>

                        <fieldset className="mb-5">
                            <legend className="mb-2 text-xs font-semibold text-neutral-600">Duration</legend>
                            <div className="grid grid-cols-2 gap-2">
                                {DURATIONS.map((hours) => (
                                    <button
                                        key={hours}
                                        type="button"
                                        aria-pressed={duration === hours}
                                        onClick={() => setDuration(hours)}
                                        className={cn(
                                            "h-11 rounded-xl text-sm font-semibold transition-colors",
                                            duration === hours ? "bg-neutral-900 text-white" : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200"
                                        )}
                                    >
                                        {hours} hours
                                    </button>
                                ))}
                            </div>
                        </fieldset>

                        <Link href={bookHref} className={cn(CTA, "h-14 w-full text-lg")}>Book now</Link>
                        <p className="mt-3 text-center text-sm text-neutral-600">You won&apos;t be charged yet</p>

                        <dl className="mt-5 space-y-3 border-t border-neutral-200 pt-5 text-neutral-700">
                            <div className="flex justify-between">
                                <dt>{duration} hour stay</dt>
                                <dd>{formatINR(stayCost)}</dd>
                            </div>
                            <div className="flex justify-between">
                                <dt>Service fee</dt>
                                <dd>{formatINR(SERVICE_FEE)}</dd>
                            </div>
                            <div className="flex justify-between border-t border-neutral-200 pt-3 font-bold text-neutral-900">
                                <dt>Total</dt>
                                <dd>{formatINR(total)}</dd>
                            </div>
                        </dl>
                    </div>
                </aside>
            </div>

            <section className="bg-neutral-50 py-12 md:py-16">
                <div className="container mx-auto px-4 lg:px-8">
                    <h2 className="mb-8 text-2xl font-bold text-neutral-900">You might also like</h2>
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {similarProperties.map((prop, idx) => (
                            <PropertyCard key={prop.id} farmhouse={prop} index={idx} />
                        ))}
                    </div>
                </div>
            </section>

            <Footer />

            <div className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-4 border-t border-neutral-200 bg-white px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden">
                <div>
                    <p className="text-lg font-bold leading-tight text-neutral-900">{formatINR(total)}</p>
                    <p className="text-xs text-neutral-600">Total for {duration} hours</p>
                </div>
                <Link href={bookHref} className={cn(CTA, "h-12 px-8")}>Book now</Link>
            </div>
        </main>
    );
}

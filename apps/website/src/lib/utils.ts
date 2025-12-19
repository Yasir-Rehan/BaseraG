
import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"
import { Bebas_Neue } from 'next/font/google'


const bebasNeue = Bebas_Neue({ 
    subsets: ['latin'],
    weight: ['400']  // Bebas Neue only has one weight
})

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs))
}

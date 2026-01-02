export interface Farmhouse {
    id: string;
    name: string;
    description: string;
    images: string[];
    basePrice: number; // Price for 12h
    rating: number;
    baseraScore: number; // Out of 10
    verifiedDate: string; // e.g., "15 Dec 2025"
    location: string;
    amenities: string[];
    type: 'house' | 'apartment' | 'villa' | 'cottage';
    bedrooms: number;
    bathrooms: number;
    area: number;
    maxGuests: number; // Maximum number of guests allowed
    isBoosted?: boolean;
    owner: {
        name: string;
        image: string;
        role: string;
    };
}

export const FARMHOUSES: Farmhouse[] = [
    {
        id: '1',
        name: 'Green Valley Farm',
        description: 'Escape to the serenity of Green Valley Farm. Nestled amidst rolling hills, this spacious farmhouse offers a perfect blend of rustic charm and modern luxury. Enjoy a private pool, a large garden for outdoor activities, and a cozy fireplace for chilly evenings. Ideal for large families and group gatherings looking for a peaceful retreat.',
        images: [
            'https://images.unsplash.com/photo-1589227365533-cee630bd59bd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80',
            'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80',
            'https://images.unsplash.com/photo-1568605114967-8130f3a36994?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80',
        ],
        basePrice: 12000,
        rating: 4.8,
        baseraScore: 9.2,
        verifiedDate: '28 Dec 2025',
        location: 'Lonavala, Maharashtra',
        amenities: ['Pool', 'WiFi', 'BBQ', 'Parking', 'Garden', 'Pet Friendly'],
        type: 'house',
        bedrooms: 4,
        bathrooms: 3,
        area: 3500,
        maxGuests: 12,
        isBoosted: true,
        owner: {
            name: 'Rajesh Kumar',
            image: 'https://ui-avatars.com/api/?name=Rajesh+Kumar&background=0D8ABC&color=fff',
            role: 'Property Owner',
        },
    },
    {
        id: '2',
        name: 'Sunset Villa',
        description: 'Experience luxury living at Sunset Villa. This stunning property features a private infinity pool overlooking the valley, a fully equipped gourmet kitchen, and spacious balconies for sunset views. Perfect for a luxurious weekend getaway with friends or family.',
        images: [
            'https://images.unsplash.com/photo-1613977257363-707ba9348227?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80',
            'https://images.unsplash.com/photo-1613490493576-7fde63acd811?ixlib=rb-4.0.3&auto=format&fit=crop&w=1471&q=80',
        ],
        basePrice: 18000,
        rating: 4.9,
        baseraScore: 9.5,
        verifiedDate: '22 Dec 2025',
        location: 'Mahabaleshwar, Maharashtra',
        amenities: ['Pool', 'AC', 'Kitchen', 'Mountain View', 'Jacuzzi', 'WiFi'],
        type: 'villa',
        bedrooms: 5,
        bathrooms: 5,
        area: 4500,
        maxGuests: 15,
        isBoosted: true,
        owner: {
            name: 'Priya Sharma',
            image: 'https://ui-avatars.com/api/?name=Priya+Sharma&background=FF385C&color=fff',
            role: 'Host',
        },
    },
    {
        id: '3',
        name: 'Rustic Retreat Cottage',
        description: 'Reconnect with nature at this charming rustic cottage. Surrounded by dense forests, it offers a tranquil escape from city life. Features a large outdoor deck, a bonfire pit, and cozy interiors. Perfect for couples or small families seeking solitude.',
        images: [
            'https://images.unsplash.com/photo-1510798831971-661eb04b3739?ixlib=rb-4.0.3&auto=format&fit=crop&w=1374&q=80',
            'https://images.unsplash.com/photo-1449844908441-8829872d2607?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80',
        ],
        basePrice: 6000,
        rating: 4.5,
        baseraScore: 8.4,
        verifiedDate: '18 Dec 2025',
        location: 'Coorg, Karnataka',
        amenities: ['Fireplace', 'Garden', 'Pets Allowed', 'Bonfire', 'Trekking'],
        type: 'cottage',
        bedrooms: 2,
        bathrooms: 1,
        area: 1200,
        maxGuests: 6,
        owner: {
            name: 'Amit Patel',
            image: 'https://ui-avatars.com/api/?name=Amit+Patel&background=4CAF50&color=fff',
            role: 'Farm Manager',
        },
    },
    {
        id: '4',
        name: 'Lakeside Haven',
        description: 'Wake up to the sound of rippling water at Lakeside Haven. This modern farmhouse sits right on the edge of a serene lake. Enjoy fishing, kayaking, or simply relaxing by the water. The property features large glass windows for panoramic views.',
        images: [
            'https://images.unsplash.com/photo-1464146072230-91cabc968266?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80',
            'https://images.unsplash.com/photo-1505577058444-a3dab90d4253?ixlib=rb-4.0.3&auto=format&fit=crop&w=1374&q=80',
        ],
        basePrice: 15000,
        rating: 4.7,
        baseraScore: 8.8,
        verifiedDate: '25 Dec 2025',
        location: 'Pawna Lake, Maharashtra',
        amenities: ['Lake View', 'Boating', 'BBQ', 'WiFi', 'Garden'],
        type: 'house',
        bedrooms: 3,
        bathrooms: 3,
        area: 2800,
        maxGuests: 10,
        owner: {
            name: 'Suresh Reddy',
            image: 'https://ui-avatars.com/api/?name=Suresh+Reddy&background=FF9800&color=fff',
            role: 'Owner',
        },
    },
    {
        id: '5',
        name: 'Heritage Haveli',
        description: 'Step back in time at Heritage Haveli. This restored farmhouse offers a glimpse into traditional architecture with modern comforts. Features a central courtyard, antique furniture, and a large orchard. A unique cultural experience.',
        images: [
            'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80',
            'https://images.unsplash.com/photo-1505691938895-1758d7feb511?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80',
        ],
        basePrice: 20000,
        rating: 4.9,
        baseraScore: 9.7,
        verifiedDate: '30 Dec 2025',
        location: 'Jaipur, Rajasthan',
        amenities: ['Pool', 'Heritage', 'Breakfast', 'Garden', 'Event Space'],
        type: 'villa',
        bedrooms: 6,
        bathrooms: 6,
        area: 6000,
        maxGuests: 20,
        isBoosted: true,
        owner: {
            name: 'Vikram Singh',
            image: 'https://ui-avatars.com/api/?name=Vikram+Singh&background=9C27B0&color=fff',
            role: 'Host',
        },
    },
    {
        id: '6',
        name: 'Orchard Farmstay',
        description: 'Stay in the middle of a blooming fruit orchard. This cozy farmhouse is perfect for nature lovers. Participate in fruit picking, enjoy fresh organic meals, and relax in the hammock. A truly refreshing experience.',
        images: [
            'https://images.unsplash.com/photo-1598228723793-52759bba239c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1374&q=80',
            'https://images.unsplash.com/photo-1592595896551-12b371d546d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80',
        ],
        basePrice: 5500,
        rating: 4.6,
        baseraScore: 8.1,
        verifiedDate: '20 Dec 2025',
        location: 'Nashik, Maharashtra',
        amenities: ['Orchard', 'Organic Food', 'Pets Allowed', 'Parking'],
        type: 'house',
        bedrooms: 2,
        bathrooms: 2,
        area: 1500,
        maxGuests: 6,
        owner: {
            name: 'Meera Desai',
            image: 'https://ui-avatars.com/api/?name=Meera+Desai&background=E91E63&color=fff',
            role: 'Farm Owner',
        },
    },
];

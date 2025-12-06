export interface Farmhouse {
    id: string;
    name: string;
    description: string;
    image: string;
    basePrice: number; // Price for 12h
    rating: number;
    location: string;
    amenities: string[];
    type: 'house' | 'apartment' | 'villa' | 'cottage';
}

export const FARMHOUSES: Farmhouse[] = [
    {
        id: '1',
        name: 'Green Valley Farm',
        description: 'A peaceful escape in the heart of nature. Perfect for weekend getaways.',
        image: 'https://images.unsplash.com/photo-1500076656116-558758c991c1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1471&q=80',
        basePrice: 5000,
        rating: 4.8,
        location: 'Lonavala, India',
        amenities: ['Pool', 'WiFi', 'BBQ', 'Parking'],
        type: 'house',
    },
    {
        id: '2',
        name: 'Sunset Villa',
        description: 'Enjoy breathtaking sunsets from this luxurious villa with a private pool.',
        image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
        basePrice: 7500,
        rating: 4.9,
        location: 'Goa, India',
        amenities: ['Pool', 'AC', 'Kitchen', 'Beach Access'],
        type: 'villa',
    },
    {
        id: '3',
        name: 'Rustic Retreat',
        description: 'Experience the charm of rustic living with modern comforts.',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
        basePrice: 4000,
        rating: 4.5,
        location: 'Coorg, India',
        amenities: ['Fireplace', 'Garden', 'Pets Allowed'],
        type: 'cottage',
    },
];

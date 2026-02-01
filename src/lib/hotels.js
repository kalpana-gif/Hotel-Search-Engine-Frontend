export const allHotels = [
    {
        id: 1,
        name: "Grand Plaza Hotel",
        location: "New York, USA",
        rating: 4.8,
        reviews: 324,
        price: 250,
        image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=400&h=300&fit=crop",
        description: "Experience the heart of New York City in our luxurious Grand Plaza Hotel. Featuring breathtaking skyline views, world-class dining, and unparalleled service.",
        images: [
            "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1200&h=800&fit=crop",
            "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&h=800&fit=crop",
            "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&h=800&fit=crop",
            "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1200&h=800&fit=crop"
        ],
        amenities: ["WiFi", "Pool", "Gym", "Restaurant", "Spa", "Concierge", "Valet Parking"],
        rooms: [
            { name: "Standard Room", price: 250, capacity: 2, size: "30m²", description: "Cozy room with city view" },
            { name: "Deluxe Suite", price: 450, capacity: 4, size: "55m²", description: "Spacious suite with separate living area" },
            { name: "Penthouse", price: 850, capacity: 6, size: "120m²", description: "Top floor luxury with panoramic views" }
        ],
        packages: [
            { name: "Weekend Getaway", discount: "15%", description: "2 nights stay + Breakfast + Late Checkout", price: 450, savings: 50 },
            { name: "Honeymoon Special", discount: "20%", description: "Suite upgrade + Champagne + Spa for 2", price: 900, savings: 200 }
        ],
        nearbyAttractions: [
            { name: "Central Park", distance: "0.5 km", type: "Park" },
            { name: "Times Square", distance: "1.2 km", type: "Landmark" },
            { name: "Broadway Theatre", distance: "1.5 km", type: "Culture" },
            { name: "Empire State Building", distance: "2.0 km", type: "Landmark" }
        ],
        policies: {
            checkIn: "3:00 PM",
            checkOut: "11:00 AM",
            cancellation: "Free cancellation up to 24 hours before check-in",
            pets: "Pets allowed (up to 10kg) - Additional fee applies"
        },
        reviewsList: [
            { user: "John D.", rating: 5, date: "Oct 2023", comment: "Absolutely stunning views and great service! The rooftop bar is a must-visit." },
            { user: "Sarah M.", rating: 4, date: "Sep 2023", comment: "Great location, but the elevators were slow. Otherwise a perfect stay." },
            { user: "Michael B.", rating: 5, date: "Aug 2023", comment: "The concierge team went above and beyond to secure us dinner reservations." }
        ]
    },
    {
        id: 2,
        name: "Seaside Resort",
        location: "Maldives",
        rating: 4.9,
        reviews: 567,
        price: 450,
        image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400&h=300&fit=crop",
        description: "Escape to paradise at Seaside Resort. Overwater bungalows, crystal clear waters, and private beaches await you.",
        images: [
            "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&h=600&fit=crop"
        ],
        amenities: ["Beach", "Spa", "Pool", "Bar", "Diving Center"],
        rooms: [
            { name: "Beach Villa", price: 450, capacity: 2, size: "80m²", description: "Direct beach access and private patio" },
            { name: "Water Villa", price: 750, capacity: 2, size: "100m²", description: "Overwater bungalow with glass floor" }
        ],
        packages: [
            { name: "All-Inclusive Week", discount: "10%", description: "7 nights + All Meals + Unlimited Drinks", price: 3000, savings: 350 }
        ],
        nearbyAttractions: [
            { name: "Coral Reef", distance: "0.1 km", type: "Nature" },
            { name: "Local Market", distance: "5 km", type: "Culture" }
        ],
        policies: {
            checkIn: "2:00 PM",
            checkOut: "12:00 PM",
            cancellation: "Non-refundable",
            pets: "Not allowed"
        },
        reviewsList: [
            { user: "Alice W.", rating: 5, date: "Jan 2024", comment: "A dream come true. The water villa was magical." },
            { user: "Bob K.", rating: 5, date: "Dec 2023", comment: "Best vacation ever. Staff was incredibly helpful." }
        ]
    },
    // ... kept other hotels simple for brevity but ensuring structure doesn't break
    {
        id: 3,
        name: "Mountain Lodge",
        location: "Swiss Alps",
        rating: 4.7,
        reviews: 189,
        price: 320,
        image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=400&h=300&fit=crop",
        description: "Cozy up in the Swiss Alps. Perfect for skiing enthusiasts and nature lovers alike.",
        images: [
            "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&h=600&fit=crop"
        ],
        amenities: ["Ski", "Sauna", "Restaurant", "Fireplace"],
        rooms: [
            { name: "Alpine Room", price: 320, capacity: 2, description: "Rustic decor with mountain view" },
            { name: "Family Chalet", price: 600, capacity: 5, description: "Two bedrooms and a kitchenette" }
        ],
        packages: [],
        nearbyAttractions: [],
        policies: { checkIn: "3PM", checkOut: "11AM", cancellation: "Flexible", pets: "Allowed" },
        reviewsList: [
            { user: "Tom H.", rating: 5, comment: "The skiing was amazing, and the sauna was perfect after a long day." }
        ]
    },
    {
        id: 4,
        name: "Urban Boutique Hotel",
        location: "Tokyo, Japan",
        rating: 4.6,
        reviews: 412,
        price: 180,
        image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400&h=300&fit=crop",
        description: "Modern style in the heart of Tokyo. Close to shopping, dining, and transit.",
        images: [
            "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&h=600&fit=crop"
        ],
        amenities: ["WiFi", "Breakfast", "Gym", "Rooftop"],
        rooms: [
            { name: "City Room", price: 180, capacity: 2, description: "Compact and modern" },
            { name: "Executive Room", price: 280, capacity: 2, description: "Higher floor with lounge access" }
        ],
        packages: [],
        nearbyAttractions: [],
        policies: { checkIn: "3PM", checkOut: "11AM", cancellation: "Flexible", pets: "Allowed" },
        reviewsList: []
    },
    {
        id: 5,
        name: "Desert Oasis",
        location: "Dubai, UAE",
        rating: 4.9,
        reviews: 298,
        price: 520,
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=300&fit=crop",
        description: "Luxury defined. Experience the grandeur of Dubai with our world-class amenities.",
        images: [
            "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop"
        ],
        amenities: ["Pool", "Spa", "Fine Dining", "Golf"],
        rooms: [
            { name: "Oasis Room", price: 520, capacity: 2, description: "Luxury room with desert view" },
            { name: "Royal Suite", price: 1200, capacity: 4, description: "Fit for a king" }
        ],
        packages: [],
        nearbyAttractions: [],
        policies: { checkIn: "3PM", checkOut: "11AM", cancellation: "Flexible", pets: "Allowed" },
        reviewsList: []
    },
    {
        id: 6,
        name: "Historic Inn",
        location: "Paris, France",
        rating: 4.5,
        reviews: 623,
        price: 280,
        image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&h=300&fit=crop",
        description: "Charm and history combined. Located near the Louvre and Notre Dame.",
        images: [
            "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&h=600&fit=crop"
        ],
        amenities: ["WiFi", "Breakfast", "Bar", "Concierge"],
        rooms: [
            { name: "Classic Room", price: 280, capacity: 2, description: "Traditional Parisian decor" }
        ],
        packages: [],
        nearbyAttractions: [],
        policies: { checkIn: "3PM", checkOut: "11AM", cancellation: "Flexible", pets: "Allowed" },
        reviewsList: []
    },
    {
        id: 7,
        name: "Beach Paradise",
        location: "Bali, Indonesia",
        rating: 4.8,
        reviews: 445,
        price: 200,
        image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=400&h=300&fit=crop",
        description: "Relax and rejuvenate in Bali. Yoga, surf, and sun.",
        images: [
            "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&h=600&fit=crop"
        ],
        amenities: ["Beach", "Pool", "Spa", "Yoga"],
        rooms: [
            { name: "Garden Villa", price: 200, capacity: 2, description: "Surrounded by tropical gardens" }
        ],
        packages: [],
        nearbyAttractions: [],
        policies: { checkIn: "3PM", checkOut: "11AM", cancellation: "Flexible", pets: "Allowed" },
        reviewsList: []
    },
    {
        id: 8,
        name: "City Center Hotel",
        location: "London, UK",
        rating: 4.4,
        reviews: 556,
        price: 310,
        image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=400&h=300&fit=crop",
        description: "Perfect for business or leisure. Walking distance to major attractions.",
        images: [
            "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&h=600&fit=crop"
        ],
        amenities: ["WiFi", "Gym", "Restaurant", "Bar"],
        rooms: [
            { name: "Double Room", price: 310, capacity: 2, description: "Modern amenities in the city center" }
        ],
        packages: [],
        nearbyAttractions: [],
        policies: { checkIn: "3PM", checkOut: "11AM", cancellation: "Flexible", pets: "Allowed" },
        reviewsList: []
    },
    {
        id: 9,
        name: "Eco Jungle Retreat",
        location: "Costa Rica",
        rating: 4.9,
        reviews: 215,
        price: 380,
        image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400&h=300&fit=crop",
        description: "Immerse yourself in nature. Sustainable luxury in the heart of the rainforest.",
        images: [
            "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&h=600&fit=crop"
        ],
        amenities: ["Eco-Tours", "Organic Food", "Yoga", "Hiking"],
        rooms: [
            { name: "Treehouse", price: 380, capacity: 2, description: "Elevated living ensuring minimal footprint" }
        ],
        packages: [],
        nearbyAttractions: [],
        policies: { checkIn: "2PM", checkOut: "11AM", cancellation: "Strict", pets: "Not allowed" },
        reviewsList: []
    },
    {
        id: 10,
        name: "Northern Lights Igloo",
        location: "Lapland, Finland",
        rating: 5.0,
        reviews: 342,
        price: 600,
        image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=400&h=300&fit=crop",
        description: "Sleep under the stars. Glass igloos designed for viewing the Aurora Borealis.",
        images: [
            "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800&h=600&fit=crop"
        ],
        amenities: ["Sauna", "Snowshoeing", "Breakfast", "Heating"],
        rooms: [
            { name: "Glass Igloo", price: 600, capacity: 2, description: "Heated glass roof for unobstructed views" }
        ],
        packages: [],
        nearbyAttractions: [],
        policies: { checkIn: "3PM", checkOut: "10AM", cancellation: "Moderate", pets: "Not allowed" },
        reviewsList: []
    }
];

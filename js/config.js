// Everything that changes between now and opening day is in this file.
//
// To open for business:
//   1. Fill in whatsapp, and any other contact details you have.
//   2. Check every price, time and description below.
//   3. Change open to true.
//
// Until both open is true and whatsapp is filled in, the site says it is a
// preview, and orders and bookings are shown but not sent.

const FARM = {
    open: false,

    whatsapp: "",   // Digits only with the country code, for example 254712345678
    phone: "",      // As it should be shown, for example +254 712 345 678
    email: "",
    map: "",        // A Google Maps link to the farm gate

    closedDays: [1], // 0 is Sunday, 1 is Monday
    hours: [
        ["Tuesday to Friday", "8:00 AM to 5:00 PM"],
        ["Saturday and Sunday", "9:00 AM to 4:00 PM"],
        ["Monday", "Closed"],
    ],

    monthlyDiscount: 10, // Percent off when an order repeats every month

    // Prices are in Kenyan shillings for a 250 g bag
    coffees: [
        {
            id: "meru-arabica", name: "Meru Arabica", price: 1200, roast: "Medium roast",
            taste: "Bright, with citrus and floral notes", beans: "SL28 and SL34, washed",
            photo: "images/coffee-2.jpg",
        },
        {
            id: "ecofarms-blend", name: "EcoFarms Blend", price: 1250, roast: "Medium-dark roast",
            taste: "Balanced, with chocolate and nuts", beans: "Three varieties, honey processed",
            photo: "images/product-3.jpg",
        },
        {
            id: "volcanic-dark", name: "Volcanic Dark Roast", price: 1350, roast: "Dark roast",
            taste: "Full-bodied, with caramel and spice", beans: "Ruiru 11, sun-dried in the cherry",
            photo: "images/product-1.jpg",
        },
        {
            id: "decaf", name: "Decaf", price: 1400, roast: "Medium roast",
            taste: "The same Arabica character without the caffeine", beans: "SL34, Swiss Water decaffeinated",
            photo: "images/product-4.jpg",
        },
    ],

    // A tour has either a price for each adult and child, or a group price
    tours: [
        {
            id: "basic", name: "Farm tour", length: "2 hours", adult: 1500, child: 800, most: 15,
            includes: ["A guided walk through the coffee", "A visit to the drying beds", "Coffee tasting"],
            times: ["9:00 AM", "11:30 AM", "2:30 PM"],
            photo: "images/tour-private.jpg",
        },
        {
            id: "premium", name: "Picking and tasting", length: "4 hours", adult: 3500, child: 1800, most: 15,
            includes: ["Everything in the farm tour", "Cherry picking, in season", "A guided cupping session", "Lunch", "A 250 g bag to take home"],
            times: ["8:30 AM", "1:00 PM"],
            photo: "images/tour-premium.jpg",
        },
        {
            id: "private", name: "Private tour", length: "3 to 4 hours", group: 8000, groupSize: 4, extra: 1500, most: 30,
            includes: ["Your own guide", "A plan built around your interests", "A longer tasting", "A 500 g bag to take home"],
            times: ["8:00 AM", "10:00 AM", "12:00 PM", "2:00 PM"],
            photo: "images/tours-hero.jpg",
        },
    ],

    courses: [
        {
            name: "Beginner workshop", price: "KSh 3,500 per person", length: "2 days, 8 to 15 people",
            text: "For new coffee farmers, or anyone thinking of growing without synthetic chemicals. Materials and lunch are included.",
            topics: ["Preparing land and choosing varieties", "Healthy soil and compost", "Natural pest and disease control", "Shade, intercropping and pruning"],
        },
        {
            name: "Advanced training", price: "KSh 12,000 per person", length: "5 days, mostly in the field",
            text: "For experienced farmers moving to organic methods. Materials and meals are included.",
            topics: ["Soil fertility and pest management", "Saving water", "How organic certification works", "Processing, planning and selling"],
        },
        {
            name: "School visits", price: "From KSh 800 per student", length: "Half day, full day or 3-day camp",
            text: "Farm visits that support agriculture, biology, geography and business lessons. A full day is KSh 1,500 per student and a camp is KSh 6,000.",
            topics: ["A farm walk and planting activity", "Soil experiments on full days", "Hands-on projects and meals at camp"],
        },
        {
            name: "Community sessions", price: "Free", length: "For local smallholder farmers",
            text: "Short sessions on practices farmers can use straight away.",
            topics: ["Compost making", "Natural pest control", "Reading a basic soil test"],
        },
    ],
};

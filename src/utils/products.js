// ! This file contains all the data for the storefront, including
// ! a new collection of stationery products with real images.

// ! Slider Data for the main banner
// Updated with real image URLs.
export const SliderData = [
  {
    id: 1,
   
    cover: "https://simplife.ae/uploads/business_sliders/slider-1696000558-331.jpg",
  },
  {
    id: 2,
 
    cover: "https://officio.in/wp-content/uploads/2021/08/WhatsApp-Image-2021-08-25-at-17.21.54.jpeg",
  },
  {
    id: 3,
   
    cover: "https://simplife.ae/uploads/business_sliders/slider-1695898667-804.jpg",
  },
  {
    id: 4,
   
    cover: "https://simplife.ae/uploads/business_sliders/slider-1695898619-741.jpg",
  },
  
];

// ! Service Data for a customer-facing service section
export const serviceData = [
  {
    icon: "<ion-icon name=\"car-outline\"></ion-icon>",
    title: "Free Shipping",
    subtitle: "On all orders over Nrs. 500.",
    bg: "#fdefe6",
  },
  {
    icon: "<ion-icon name=\"card-outline\"></ion-icon>",
    title: "Secure Checkout",
    subtitle: "Your information is protected with us.",
    bg: "#ceebe9",
  },
  {
    icon: "<ion-icon name=\"shield-half-outline\"></ion-icon>",
    title: "Quality Guarantee",
    subtitle: "Not satisfied? We'll make it right.",
    bg: "#e2f2b2",
  },
];

// ! Product Section
// A single, clean array of products with working image URLs.
export const products = [
  {
    id: "01",
    productName: "Premium Fountain Pen",
    imgUrl: "https://i.ibb.co/b3XG553/fountain-pen.jpg",
    category: "Writing",
    price: 1999,
    discount: 20,
    shortDesc: "A timeless writing instrument with a smooth ink flow.",
    description: "Crafted with a durable metal body and a fine-point nib for elegant, expressive writing.",
    reviews: [{ rating: 4.7, text: "Excellent pen, a joy to write with." }],
    avgRating: 4.7,
  },
  {
    id: "02",
    productName: "Leather-Bound Journal",
    imgUrl: "https://i.ibb.co/h99L354/journal.jpg",
    category: "Paper Products",
    price: 1500,
    discount: 15,
    shortDesc: "High-quality, acid-free paper perfect for journaling.",
    description: "Bound in genuine leather, this journal features 200 lined pages and a durable elastic closure.",
    reviews: [
      { rating: 4.8, text: "Beautifully made and a pleasure to use." },
      { rating: 4.8, text: "Perfect for my daily thoughts." },
    ],
    avgRating: 4.8,
  },
  {
    id: "03",
    productName: "Bamboo Desk Organizer",
    imgUrl: "https://i.ibb.co/K2J9cR1/desk-organizer.jpg",
    category: "Organizing Tools",
    price: 850,
    discount: 0,
    shortDesc: "Keeps your desk tidy with a minimalist design.",
    description: "Multiple compartments for pens, paper clips, and notes. Made from sustainable bamboo.",
    reviews: [{ rating: 4.6, text: "A great addition to my workspace." }],
    avgRating: 4.6,
  },
  {
    id: "04",
    productName: "Colored Pencils (Set of 36)",
    imgUrl: "https://i.ibb.co/7j91wS0/colored-pencils.jpg",
    category: "Art Supplies",
    price: 750,
    discount: 10,
    shortDesc: "A vibrant set of colored pencils for artists of all levels.",
    description: "Features a wide range of colors with smooth, blendable cores for a professional finish.",
    reviews: [{ rating: 4.9, text: "The colors are so rich!" }],
    avgRating: 4.9,
  },
  {
    id: "05",
    productName: "Gel Pen Set",
    imgUrl: "https://i.ibb.co/4T7x37F/gel-pen-set.jpg",
    category: "Writing",
    price: 400,
    discount: 0,
    shortDesc: "Smooth-writing gel pens in assorted colors.",
    description: "This set includes 10 pens with quick-drying, smudge-proof ink. Ideal for notes and doodles.",
    reviews: [{ rating: 4.5, text: "Smooth and reliable." }],
    avgRating: 4.5,
  },
  {
    id: "06",
    productName: "A4 Sketchbook",
    imgUrl: "https://i.ibb.co/wJ1q5sH/sketchbook.jpg",
    category: "Paper Products",
    price: 600,
    discount: 5,
    shortDesc: "Perfect for drawing, sketching, and ink work.",
    description: "An A4-sized sketchbook with high-quality, perforated pages for easy removal.",
    reviews: [{ rating: 4.7, text: "Great for my art class." }],
    avgRating: 4.7,
  },
  {
    id: "07",
    productName: "Stainless Steel Ruler",
    imgUrl: "https://i.ibb.co/f2f518p/ruler.jpg",
    category: "Organizing Tools",
    price: 250,
    discount: 0,
    shortDesc: "Durable and precise ruler for all your measurement needs.",
    description: "A 12-inch stainless steel ruler with etched markings that won't fade over time.",
    reviews: [{ rating: 4.9, text: "Very sturdy and accurate." }],
    avgRating: 4.9,
  },
];

/* ==========================================================================
   ZORKA — CONTENT DATA
   Single source of truth for all dynamic content rendered by menu.js and
   modal.js. This is intentionally a lean starting set (4 categories, 2
   items each, all vegetarian) — expand any array below to grow the menu;
   nothing else in the codebase needs to change.
   ========================================================================== */

/* ---------- Food Categories ---------- */
const categories = [
  { id: 'pizza', name: 'Pizza', icon: 'pizza' },
  { id: 'pasta', name: 'Pasta', icon: 'utensils' },
  { id: 'indian', name: 'Indian', icon: 'flame' },
  { id: 'desserts', name: 'Desserts', icon: 'cake-slice' },
];

/* ---------- Today's Offers ---------- */
const offers = [
  {
    id: 'offer-pasta',
    badge: 'Flat 20% Off',
    title: 'On All Pasta',
    image: 'assets/images/offers/flat-20-pasta.webp',
  },
  {
    id: 'offer-thali',
    badge: 'Weekend Special',
    title: 'Veg Thali Feast',
    image: 'assets/images/offers/weekend-thali-feast.webp',
  },
];

/* ---------- Signature Dishes (Story section) ---------- */
const signatureDishes = [
  {
    id: 'truffle-risotto',
    name: 'Truffle Risotto',
    category: 'italian',
    price: 18,
    rating: 4.9,
    image: 'assets/images/italian/truffle-risotto.webp',
    description: 'Creamy Arborio rice with wild mushrooms, truffle oil, parmesan & micro herbs.',
    calories: 620, protein: 14, carbs: 68, fat: 28,
    ingredients: ['Arborio rice', 'Wild mushrooms', 'Truffle oil', 'Parmesan', 'Micro herbs'],
    prepTime: '25 min', popularity: 95, veg: true, chefRec: true,
  },
  {
    id: 'chocolate-dome',
    name: 'Chocolate Dome',
    category: 'desserts',
    price: 12,
    rating: 4.8,
    image: 'assets/images/desserts/chocolate-dome.webp',
    description: 'Decadent chocolate mousse with a gooey center, served with chocolate soil.',
    calories: 480, protein: 6, carbs: 52, fat: 26,
    ingredients: ['Dark chocolate', 'Chocolate mousse', 'Chocolate soil', 'Fresh mint', 'Red currants'],
    prepTime: '15 min', popularity: 91, veg: true, chefRec: false,
  },
];

/* ---------- Combo Meals ---------- */
const combos = [
  {
    id: 'solo-combo',
    name: 'Solo Combo (Veg Thali)',
    price: 14.99,
    save: '15%',
    image: 'assets/images/combo/solo-combo.webp',
    description: 'A wholesome thali with dal, sabzi, paneer curry, rice, roti, raita, salad, pickle & dessert.',
    calories: 980, protein: 32, carbs: 140, fat: 30,
    ingredients: ['Dal', 'Mixed sabzi', 'Paneer curry', 'Steamed rice', 'Roti', 'Raita', 'Salad', 'Pickle', 'Dessert'],
    prepTime: '20 min', popularity: 90, veg: true, chefRec: true, rating: 4.8,
  },
  {
    id: 'family-combo',
    name: 'Family Combo (Veg Spread)',
    price: 44.99,
    save: '25%',
    image: 'assets/images/combo/family-combo.webp',
    description: 'A complete veg feast for the whole family with starters, mains, breads, rice, sides & desserts.',
    calories: 3200, protein: 96, carbs: 380, fat: 110,
    ingredients: ['Assorted starters', 'Paneer mains', 'Breads', 'Rice', 'Sides', 'Dessert platter', 'Juices'],
    prepTime: '35 min', popularity: 93, veg: true, chefRec: true, rating: 4.9,
  },
];

/* ---------- Full Menu Items (grouped by category, each opens the food modal) ---------- */
const menuItems = [
  // Pizza
  { id: 'margherita', name: 'Margherita Pizza', category: 'pizza', price: 11, rating: 4.7,
    image: 'assets/images/pizza/margherita.webp',
    description: 'Wood-fired classic with San Marzano tomato, fresh mozzarella, and basil.',
    calories: 780, protein: 28, carbs: 92, fat: 30,
    ingredients: ['San Marzano tomato', 'Fresh mozzarella', 'Basil', 'Olive oil', 'Pizza dough'],
    prepTime: '18 min', popularity: 93, veg: true, chefRec: false },
  { id: 'paneer-tikka-pizza', name: 'Paneer Tikka Pizza', category: 'pizza', price: 13, rating: 4.8,
    image: 'assets/images/pizza/paneer-tikka-pizza.webp',
    description: 'Tandoor-spiced paneer, onions, and peppers on a smoky tikka base.',
    calories: 820, protein: 34, carbs: 88, fat: 34,
    ingredients: ['Paneer', 'Tikka masala', 'Bell peppers', 'Red onion', 'Mozzarella'],
    prepTime: '18 min', popularity: 90, veg: true, chefRec: true },

  // Pasta
  { id: 'alfredo-pasta', name: 'Alfredo Pasta', category: 'pasta', price: 12, rating: 4.7,
    image: 'assets/images/pasta/alfredo.webp',
    description: 'Fettuccine tossed in a rich, creamy Parmesan and garlic sauce.',
    calories: 640, protein: 18, carbs: 74, fat: 30,
    ingredients: ['Fettuccine', 'Cream', 'Parmesan', 'Garlic', 'Butter', 'Parsley'],
    prepTime: '16 min', popularity: 88, veg: true, chefRec: false },
  { id: 'penne-arrabbiata', name: 'Penne Arrabbiata', category: 'pasta', price: 12, rating: 4.6,
    image: 'assets/images/pasta/penne-arrabbiata.webp',
    description: 'Penne in a fiery tomato and red chili sauce with garlic and basil.',
    calories: 590, protein: 16, carbs: 82, fat: 18,
    ingredients: ['Penne', 'San Marzano tomato', 'Red chili', 'Garlic', 'Basil'],
    prepTime: '16 min', popularity: 85, veg: true, chefRec: false },

  // Indian
  { id: 'paneer-tikka', name: 'Paneer Tikka', category: 'indian', price: 13, rating: 4.8,
    image: 'assets/images/indian/paneer-tikka.webp',
    description: 'Char-grilled marinated paneer skewers with bell peppers and onion.',
    calories: 380, protein: 22, carbs: 14, fat: 26,
    ingredients: ['Paneer', 'Yogurt marinade', 'Bell peppers', 'Onion', 'Tandoori masala'],
    prepTime: '18 min', popularity: 89, veg: true, chefRec: true },
  { id: 'veg-biryani', name: 'Vegetable Dum Biryani', category: 'indian', price: 12, rating: 4.6,
    image: 'assets/images/indian/veg-biryani.webp',
    description: 'Fragrant basmati rice dum-cooked with garden vegetables and whole spices.',
    calories: 640, protein: 16, carbs: 104, fat: 14,
    ingredients: ['Basmati rice', 'Mixed vegetables', 'Mint', 'Whole spices', 'Ghee'],
    prepTime: '30 min', popularity: 86, veg: true, chefRec: false },

  // Desserts
  { id: 'tiramisu', name: 'Tiramisu Classico', category: 'desserts', price: 9, rating: 4.8,
    image: 'assets/images/desserts/tiramisu.webp',
    description: 'Espresso-soaked ladyfingers layered with mascarpone cream and cocoa dust.',
    calories: 420, protein: 8, carbs: 44, fat: 22,
    ingredients: ['Ladyfingers', 'Mascarpone', 'Espresso', 'Cocoa powder'],
    prepTime: '10 min', popularity: 90, veg: true, chefRec: false },
  { id: 'lava-cake', name: 'Chocolate Lava Cake', category: 'desserts', price: 9, rating: 4.8,
    image: 'assets/images/desserts/lava-cake.webp',
    description: 'Warm chocolate cake with a molten center, served with vanilla ice cream.',
    calories: 460, protein: 7, carbs: 50, fat: 24,
    ingredients: ['Dark chocolate', 'Butter', 'Eggs', 'Flour', 'Vanilla ice cream'],
    prepTime: '18 min', popularity: 93, veg: true, chefRec: true },
];

/* ---------- Why ZORKA ---------- */
const whyZorka = [
  { icon: 'wheat', title: 'Farm Fresh Ingredients', text: 'Sourced daily from trusted local farms for peak flavor and quality.' },
  { icon: 'chef-hat', title: 'Expert Culinary Team', text: 'Chefs trained across Michelin-starred kitchens worldwide.' },
  { icon: 'sparkles', title: 'Ambience That Speaks', text: 'Warm lighting and cinematic interiors designed for every occasion.' },
  { icon: 'shield-check', title: 'Hygiene & Quality', text: 'Rigorous kitchen standards and quality checks on every dish.' },
  { icon: 'lightbulb', title: 'Innovative Menu', text: 'Seasonal specials and fusion dishes that keep the menu exciting.' },
  { icon: 'heart-handshake', title: 'Exceptional Service', text: 'Attentive, warm hospitality from the moment you walk in.' },
  { icon: 'party-popper', title: 'Perfect for Any Occasion', text: 'From quiet dinners to large celebrations, we adapt to you.' },
  { icon: 'award', title: 'Award Winning Restaurant', text: 'Recognized by guests and critics as a top dining destination.' },
];

/* ---------- Gallery ---------- */
const galleryImages = [
  { id: 'g1', src: 'assets/images/gallery/kitchen.webp', title: 'Kitchen', category: 'kitchen' },
  { id: 'g2', src: 'assets/images/gallery/bar-drinks-area.webp', title: 'Bar / Drinks Area', category: 'ambience' },
];

/* ---------- Testimonials ---------- */
const testimonials = [
  { text: 'An extraordinary dining experience! The ambiance, service, and food were beyond perfection. Highly recommend the Truffle Risotto!', rating: 5, name: 'Rohan Mehta', role: 'Verified Guest', avatar: 'assets/images/avatars/rohan-mehta.webp' },
  { text: 'The flavors, presentation, and attention to detail are simply outstanding. My new favorite restaurant in the city!', rating: 5, name: 'Neha Kapoor', role: 'Verified Guest', avatar: 'assets/images/avatars/neha-kapoor.webp' },
];

/* ---------- FAQ ---------- */
const faqs = [
  { question: 'What are your opening hours?', answer: 'We are open daily from 7:00 AM to 11:00 PM. Breakfast runs 7–10 AM, lunch 11 AM–3 PM, and dinner 6–11 PM.' },
  { question: 'Do I need a reservation?', answer: 'Walk-ins are always welcome, but we recommend reserving ahead for weekends and special occasions. You can book through this website or by calling +91 98765 43210.' },
  { question: 'Is parking available?', answer: 'Yes — complimentary valet parking is available for all guests, plus a dedicated lot with space for 40 vehicles.' },
  { question: 'Do you offer home delivery?', answer: 'Yes, through our own fleet as well as Zomato and Swiggy, within a 5km radius.' },
  { question: 'Can I host a birthday party at ZORKA?', answer: 'Absolutely! Our private dining room seats up to 20 guests, and the main hall can host up to 80. Just give us 48 hours notice.' },
  { question: 'Do you have options for dietary restrictions?', answer: 'Yes, we offer extensive vegetarian and vegan options, clearly marked on the menu. Let your server know about any allergies.' },
];

// Expose to global scope
window.ZorkaData = {
  categories, offers, signatureDishes, combos, menuItems,
  whyZorka, galleryImages, testimonials, faqs,
};

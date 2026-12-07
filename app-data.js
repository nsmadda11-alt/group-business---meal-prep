const MEALS = [
  { id: "m1", name: "Grilled Lemon Herb Chicken & Quinoa", calories: 520, protein: 46, carbs: 42, fat: 14, tags: ["High-Protein", "Dairy-Free", "Nut-Free"], ingredients: "Chicken breast, quinoa, broccoli, olive oil, lemon, garlic", image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=300&q=80" },
  { id: "m2", name: "Teriyaki Salmon & Jasmine Rice", calories: 580, protein: 42, carbs: 54, fat: 18, tags: ["High-Protein", "Dairy-Free", "Nut-Free"], ingredients: "Atlantic salmon, jasmine rice, snap peas, gluten-free tamari, ginger", image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=300&q=80" },
  { id: "m3", name: "Turkey Taco Bowl & Black Beans", calories: 540, protein: 44, carbs: 48, fat: 15, tags: ["High-Protein", "Dairy-Free", "Nut-Free"], ingredients: "Lean ground turkey, black beans, brown rice, roasted corn, salsa", image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=300&q=80" },
  { id: "m4", name: "Garlic Steak & Sweet Potato Mash", calories: 610, protein: 48, carbs: 45, fat: 22, tags: ["High-Protein", "Dairy-Free", "Nut-Free"], ingredients: "Sirloin steak, sweet potato, green beans, roasted garlic, rosemary", image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=300&q=80" },
  { id: "m5", name: "Mediterranean Chickpea & Falafel Bowl", calories: 490, protein: 22, carbs: 62, fat: 16, tags: ["Dairy-Free", "Nut-Free", "Plant-Based"], ingredients: "Baked falafel, chickpeas, cucumber, tomato, tahini-lemon dressing", image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=300&q=80" },
  { id: "m6", name: "Pesto Chicken Pasta & Spinach", calories: 590, protein: 45, carbs: 52, fat: 19, tags: ["High-Protein"], ingredients: "Chicken breast, whole-wheat penne, spinach, basil pesto (contains dairy & pine nuts)", image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=300&q=80" }
];

const MEAL_PRICE = 12.00;
const BUNDLE_DISCOUNT = 0.15;

function saveDemoQuote(version, data) {
  const payload = {
    version,
    selectedMealIds: data.selectedMealIds || [],
    fulfillmentMode: data.fulfillmentMode || "Pickup",
    firstName: (data.firstName || "").trim(),
    pickupWindow: data.pickupWindow || "Sunday 10 AM – 1 PM",
    demoReference: "DEMO-" + Math.floor(100000 + Math.random() * 900000),
    savedAt: new Date().toISOString()
  };
  localStorage.setItem("mealPrepDemoQuote_" + version, JSON.stringify(payload));
  return payload;
}

function loadDemoQuote(version) {
  const raw = localStorage.getItem("mealPrepDemoQuote_" + version);
  return raw ? JSON.parse(raw) : null;
}

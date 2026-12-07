const MEALS = [
  {
    id: "m1",
    name: "Grilled Lemon Herb Chicken & Quinoa",
    calories: 520, protein: 46, carbs: 42, fat: 14,
    tags: ["High-Protein", "Dairy-Free", "Nut-Free"],
    ingredients: "Chicken breast, quinoa, broccoli, olive oil, lemon, garlic",
    image: "data:image/svg+xml;utf8," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120"><rect width="120" height="120" rx="16" fill="#fef3c7"/><circle cx="60" cy="60" r="40" fill="#fde68a" stroke="#f59e0b" stroke-width="3"/><ellipse cx="52" cy="56" rx="18" ry="12" fill="#d97706"/><circle cx="74" cy="52" r="9" fill="#16a34a"/><circle cx="68" cy="72" r="8" fill="#15803d"/><text x="60" y="108" font-family="sans-serif" font-size="11" font-weight="bold" text-anchor="middle" fill="#78350f">CHICKEN</text></svg>')
  },
  {
    id: "m2",
    name: "Teriyaki Salmon & Jasmine Rice",
    calories: 580, protein: 42, carbs: 54, fat: 18,
    tags: ["High-Protein", "Dairy-Free", "Nut-Free"],
    ingredients: "Atlantic salmon, jasmine rice, snap peas, gluten-free tamari, ginger",
    image: "data:image/svg+xml;utf8," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120"><rect width="120" height="120" rx="16" fill="#ffedd5"/><circle cx="60" cy="60" r="40" fill="#fff7ed" stroke="#ea580c" stroke-width="3"/><ellipse cx="60" cy="56" rx="22" ry="12" fill="#fb7185"/><path d="M42 54 Q60 46 78 54" stroke="#fff1f2" stroke-width="2" fill="none"/><circle cx="48" cy="70" r="6" fill="#22c55e"/><text x="60" y="108" font-family="sans-serif" font-size="11" font-weight="bold" text-anchor="middle" fill="#9a3412">SALMON</text></svg>')
  },
  {
    id: "m3",
    name: "Turkey Taco Bowl & Black Beans",
    calories: 540, protein: 44, carbs: 48, fat: 15,
    tags: ["High-Protein", "Dairy-Free", "Nut-Free"],
    ingredients: "Lean ground turkey, black beans, brown rice, roasted corn, salsa",
    image: "data:image/svg+xml;utf8," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120"><rect width="120" height="120" rx="16" fill="#dcfce7"/><circle cx="60" cy="60" r="40" fill="#f0fdf4" stroke="#16a34a" stroke-width="3"/><circle cx="52" cy="54" r="10" fill="#92400e"/><circle cx="68" cy="54" r="10" fill="#1e293b"/><circle cx="60" cy="68" r="9" fill="#eab308"/><text x="60" y="108" font-family="sans-serif" font-size="11" font-weight="bold" text-anchor="middle" fill="#166534">TURKEY BOWL</text></svg>')
  },
  {
    id: "m4",
    name: "Garlic Steak & Sweet Potato Mash",
    calories: 610, protein: 48, carbs: 45, fat: 22,
    tags: ["High-Protein", "Dairy-Free", "Nut-Free"],
    ingredients: "Sirloin steak, sweet potato, green beans, roasted garlic, rosemary",
    image: "data:image/svg+xml;utf8," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120"><rect width="120" height="120" rx="16" fill="#fee2e2"/><circle cx="60" cy="60" r="40" fill="#fef2f2" stroke="#dc2626" stroke-width="3"/><ellipse cx="55" cy="55" rx="18" ry="11" fill="#7f1d1d"/><circle cx="70" cy="68" r="10" fill="#f97316"/><text x="60" y="108" font-family="sans-serif" font-size="11" font-weight="bold" text-anchor="middle" fill="#991b1b">STEAK</text></svg>')
  },
  {
    id: "m5",
    name: "Mediterranean Chickpea & Falafel Bowl",
    calories: 490, protein: 22, carbs: 62, fat: 16,
    tags: ["Dairy-Free", "Nut-Free", "Plant-Based"],
    ingredients: "Baked falafel, chickpeas, cucumber, tomato, tahini-lemon dressing",
    image: "data:image/svg+xml;utf8," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120"><rect width="120" height="120" rx="16" fill="#e0f2fe"/><circle cx="60" cy="60" r="40" fill="#f0f9ff" stroke="#0284c7" stroke-width="3"/><circle cx="50" cy="56" r="9" fill="#ca8a04"/><circle cx="68" cy="54" r="9" fill="#ca8a04"/><circle cx="60" cy="70" r="8" fill="#ef4444"/><text x="60" y="108" font-family="sans-serif" font-size="11" font-weight="bold" text-anchor="middle" fill="#075985">FALAFEL</text></svg>')
  },
  {
    id: "m6",
    name: "Pesto Chicken Pasta & Spinach",
    calories: 590, protein: 45, carbs: 52, fat: 19,
    tags: ["High-Protein"],
    ingredients: "Chicken breast, whole-wheat penne, spinach, basil pesto (contains dairy & pine nuts)",
    image: "data:image/svg+xml;utf8," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120"><rect width="120" height="120" rx="16" fill="#d1fae5"/><circle cx="60" cy="60" r="40" fill="#ecfdf5" stroke="#059669" stroke-width="3"/><path d="M40 58 Q60 40 80 58" stroke="#10b981" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M44 68 Q60 52 76 68" stroke="#34d399" stroke-width="6" fill="none" stroke-linecap="round"/><text x="60" y="108" font-family="sans-serif" font-size="11" font-weight="bold" text-anchor="middle" fill="#065f46">PESTO PASTA</text></svg>')
  }
];

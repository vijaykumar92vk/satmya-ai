export const mealDatabase = {
    breakfast: [
        {
            name: "Poha with Peanuts",
            type: "light",
            qty: "1.5 cups",
            ingredients: [
                { name: "Peanuts", qty: "1 tbsp", reason: "Healthy fats" },
                { name: "Curry Leaves", qty: "6-8", reason: "Digestion" },
                { name: "Lemon", qty: "Half", reason: "Vitamin C" },
                { name: "Mustard Seeds", qty: "1/4 tsp", reason: "Flavor" }
            ],
            benefits: ["Easy digestion", "Steady energy", "Gluten free"],
            tags: ["acidity", "bloating"]
        },
        {
            name: "Oats Porridge",
            type: "fiber",
            qty: "1 bowl",
            ingredients: [
                { name: "Chia Seeds", qty: "1 tsp", reason: "Omega-3" },
                { name: "Banana", qty: "1 small", reason: "Potassium" },
                { name: "Almonds", qty: "5 soaked", reason: "Protein" }
            ],
            benefits: ["High fiber", "Keeps full longer", "Heart healthy"],
            tags: ["constipation", "weight_loss"]
        },
        {
            name: "Idli with Coconut Chutney",
            type: "fermented",
            qty: "3 pieces",
            ingredients: [
                { name: "Coconut Chutney", qty: "2 tbsp", reason: "Healthy fats" },
                { name: "Sambar", qty: "1 bowl", reason: "Protein & Veggies" }
            ],
            benefits: ["Gut friendly", "Probiotic", "Steam cooked (no oil)"],
            tags: ["acidity", "sensitive_stomach"]
        },
        {
            name: "Moong Dal Cheela",
            type: "protein",
            qty: "2 pieces",
            ingredients: [
                { name: "Paneer filling", qty: "2 tbsp", reason: "Extra protein" },
                { name: "Green Chutney", qty: "1 tbsp", reason: "Digestion" }
            ],
            benefits: ["High protein", "Muscle repair", "Low carb"],
            tags: ["weight_loss", "muscle_gain"]
        }
    ],
    lunch: [
        {
            name: "Roti & Dal Tadka",
            type: "balanced",
            qty: "2 Roti + 1 Bowl Dal",
            ingredients: [
                { name: "Ghee", qty: "1 tsp", reason: "Lubrication" },
                { name: "Salad", qty: "1 plate", reason: "Fiber" },
                { name: "Jeera", qty: "1 pinch", reason: "Anti-bloating" }
            ],
            benefits: ["Complete protein", "Fiber rich", "Sustained energy"],
            tags: ["general", "constipation"]
        },
        {
            name: "Curd Rice with Pomegranate",
            type: "cooling",
            qty: "1.5 cups",
            ingredients: [
                { name: "Curd", qty: "1 cup", reason: "Probiotic" },
                { name: "Pomegranate", qty: "2 tbsp", reason: "Antioxidant" },
                { name: "Ginger", qty: "Small piece", reason: "Digestion" }
            ],
            benefits: ["Cools stomach", "Good for gut", "Hydrating"],
            tags: ["acidity", "heat"]
        }
    ],
    snack: [
        {
            name: "Roasted Makhana",
            type: "light",
            qty: "1 cup",
            ingredients: [
                { name: "Ghee", qty: "1/2 tsp", reason: "Roasting" },
                { name: "Black Salt", qty: "Pinch", reason: "Taste" }
            ],
            benefits: ["Low calorie", "Calcium rich", "Crunchy"],
            tags: ["weight_loss", "acidity"]
        },
        {
            name: "Fruit Bowl",
            type: "fresh",
            qty: "1 bowl",
            ingredients: [
                { name: "Papaya", qty: "1 cup", reason: "Enzymes" },
                { name: "Pumpkin Seeds", qty: "1 tsp", reason: "Zinc" }
            ],
            benefits: ["Vitamins", "Hydration", "Skin health"],
            tags: ["constipation", "energy"]
        }
    ],
    dinner: [
        {
            name: "Vegetable Khichdi",
            type: "light",
            qty: "1 bowl",
            ingredients: [
                { name: "Moong Dal", qty: "1/2 cup", reason: "Protein" },
                { name: "Rice", qty: "1/2 cup", reason: "Carbs" },
                { name: "Veggies", qty: "1/2 cup", reason: "Micronutrients" }
            ],
            benefits: ["Easy to digest", "Comfort food", "Good sleep"],
            tags: ["bloating", "sleep", "acidity"]
        },
        {
            name: "Grilled Paneer Salad",
            type: "low_carb",
            qty: "1 plate",
            ingredients: [
                { name: "Paneer", qty: "100g", reason: "Protein" },
                { name: "Bell Peppers", qty: "1/2 cup", reason: "Vitamin C" },
                { name: "Olive Oil", qty: "1 tsp", reason: "Healthy Fat" }
            ],
            benefits: ["High protein", "Light on stomach", "Muscle repair"],
            tags: ["weight_loss", "muscle_gain"]
        }
    ]
};

export function getSmartMeal(mealType, healthProfile, excludeList = []) {
    const options = mealDatabase[mealType];
    // Filter by tags (matches)
    let bestMatches = options.filter(m => {
        // If profile has tags that match meal tags
        // e.g. healthProfile.issues = ['acidity'] and meal.tags includes 'acidity'
        return healthProfile.issues.some(issue => m.tags.includes(issue));
    });

    // If no specific match, use general options
    if (bestMatches.length === 0) {
        bestMatches = options;
    }

    // Filter out excludes
    let candidates = bestMatches.filter(m => !excludeList.includes(m.name));

    // If we filtered everything out, reset
    if (candidates.length === 0) candidates = bestMatches;

    // Pick random
    const primary = candidates[Math.floor(Math.random() * candidates.length)];

    // Find alternatives (any other options in same category)
    const alts = options.filter(m => m.name !== primary.name).slice(0, 2);

    return {
        ...primary,
        alternatives: alts
    };
}

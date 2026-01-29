export const foods = [
    // Cooling Foods (Good for Acidity/Heat)
    { name: "Cucumber", type: "Vegetable", qualities: ["cooling", "light"], meals: ["lunch", "snack"] },
    { name: "Coconut Water", type: "Drink", qualities: ["cooling", "hydrating"], meals: ["breakfast", "snack"] },
    { name: "Mint / Coriander", type: "Herb", qualities: ["cooling"], meals: ["lunch", "dinner"] },
    { name: "Melon", type: "Fruit", qualities: ["cooling", "hydrating"], meals: ["breakfast", "snack"] },
    { name: "Fennel Seeds", type: "Spice", qualities: ["cooling", "digestive"], meals: ["lunch", "dinner"] },
    { name: "Milk (Cold)", type: "Dairy", qualities: ["cooling"], meals: ["snack"] },

    // Light Foods (Good for Bloating/Low Appetite)
    { name: "Moong Dal Soup", type: "Legume", qualities: ["light", "protein"], meals: ["dinner", "lunch"] },
    { name: "Papaya", type: "Fruit", qualities: ["digestive"], meals: ["breakfast"] },
    { name: "Ginger Tea", type: "Drink", qualities: ["digestive", "heating"], meals: ["breakfast", "snack"] },
    { name: "Steamed Rice", type: "Grain", qualities: ["light"], meals: ["lunch", "dinner"] },
    { name: "Zucchini", type: "Vegetable", qualities: ["light"], meals: ["lunch", "dinner"] },

    // Fiber Rich (Good for Constipation/Weight Loss)
    { name: "Oats", type: "Grain", qualities: ["fiber", "heavy"], meals: ["breakfast"] },
    { name: "Leafy Greens", type: "Vegetable", qualities: ["fiber", "light"], meals: ["lunch", "dinner"] },
    { name: "Flax Seeds", type: "Nut", qualities: ["fiber", "heating"], meals: ["snack", "breakfast"] },
    { name: "Whole Wheat", type: "Grain", qualities: ["fiber", "heavy"], meals: ["lunch"] },
    { name: "Apple", type: "Fruit", qualities: ["fiber"], meals: ["snack", "breakfast"] },

    // Nourishing/Building (Good for Weakness/Sleep)
    { name: "Almonds (Soaked)", type: "Nut", qualities: ["heavy", "nourishing"], meals: ["breakfast", "snack"] },
    { name: "Dates", type: "Fruit", qualities: ["heavy", "energy"], meals: ["snack"] },
    { name: "Warm Milk + Nutmeg", type: "Drink", qualities: ["sedative"], meals: ["dinner"] },
    { name: "Ghee", type: "Fat", qualities: ["nourishing", "cooling"], meals: ["lunch", "dinner"] },
    { name: "Sweet Potato", type: "Vegetable", qualities: ["heavy", "grounding"], meals: ["lunch", "dinner"] }
];

export const avoidRules = {
    acidity: [
        { food: "Spicy Pickles", reason: "Irritates stomach lining" },
        { food: "Deep Fried Snacks", reason: "Increases acid production" },
        { food: "Excess Coffee", reason: "Triggers heartburn" }
    ],
    bloating: [
        { food: "Raw Beans/Rajma", reason: "Hard to digest, causes gas" },
        { food: "Cold Carbonated Drinks", reason: "Traps gas in stomach" },
        { food: "Leftover/Stale Food", reason: "Creates ama (toxins)" }
    ],
    constipation: [
        { food: "Dry Crackers/Biscuits", reason: "Lacks moisture and fiber" },
        { food: "Maida (White Flour)", reason: "Clogs digestive tract" }
    ],
    general: [
        { food: "Frozen Meals", reason: "Low nutrition, high sodium" },
        { food: "Sugary Drinks", reason: "Spikes insulin, low energy later" }
    ]
};

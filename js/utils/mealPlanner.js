import { getSmartMeal } from '../data/meals.js';
import { avoidRules } from '../data/foods.js';

export function generateMealPlan(healthProfile) {
    // healthProfile = { issues: ['acidity'], goal: 'lose' ... }

    // 1. Generate core meals
    const breakfast = getSmartMeal('breakfast', healthProfile);
    const lunch = getSmartMeal('lunch', healthProfile);
    const snack = getSmartMeal('snack', healthProfile);
    const dinner = getSmartMeal('dinner', healthProfile);

    // 2. Generate Avoid List
    let avoidList = [];
    healthProfile.issues.forEach(issue => {
        if (avoidRules[issue]) {
            avoidList = [...avoidList, ...avoidRules[issue]];
        }
    });
    if (avoidList.length === 0) avoidList = avoidRules.general;
    // Deduplicate
    avoidList = Array.from(new Set(avoidList.map(a => a.food)))
        .map(food => avoidList.find(a => a.food === food));

    return {
        meals: { breakfast, lunch, snack, dinner },
        avoid: avoidList.slice(0, 5),
        tips: generateTips(healthProfile)
    };
}

function generateTips(profile) {
    let tips = [];
    if (profile.hydration === 'Low') tips.push("Start your day with 2 glasses of warm water.");
    if (profile.issues.includes('acidity')) tips.push("Avoid long gaps between meals.");
    if (profile.issues.includes('bloating')) tips.push("Chew your food thoroughly and eat slowly.");
    if (profile.sleep === 'Poor') tips.push("Avoid screens 1 hour before bed.");

    if (tips.length < 3) tips.push("Take a short walk after lunch.");
    return tips.slice(0, 3);
}

// Helper to swap a specific meal
export function swapMeal(mealType, currentMealName, healthProfile) {
    return getSmartMeal(mealType, healthProfile, [currentMealName]);
}

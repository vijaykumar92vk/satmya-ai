export function analyzeHealth(answers) {
    // answers: { acidity: 'high', water: 'low'... }

    // 1. Calculate Digestion Score
    // Factors: Acidity, Bloating, Bowel
    let digestionPoints = 0;
    if (answers.acidity === 'low') digestionPoints++;
    if (answers.bloating === 'low') digestionPoints++;
    if (answers.bowel === 'regular') digestionPoints++;

    let digestionStatus = "Fair";
    if (digestionPoints === 3) digestionStatus = "Good";
    if (digestionPoints <= 1) digestionStatus = "Needs Attention";

    // 2. Hydration
    let hydrationStatus = "Good";
    if (answers.water === 'low') hydrationStatus = "Low";
    if (answers.water === 'medium') hydrationStatus = "Average";

    // 3. Energy
    let energyStatus = "Balanced";
    if (answers.energy === 'low') energyStatus = "Low";
    else if (answers.energy === 'high') energyStatus = "High";

    // 4. Sleep
    let sleepStatus = "Good";
    if (answers.sleep === 'disturbed' || answers.sleep === 'insomnia') sleepStatus = "Poor";

    // 5. Identification of Key Issues (Tags)
    let issues = [];
    if (answers.acidity === 'high' || answers.acidity === 'medium') issues.push('acidity');
    if (answers.bloating === 'high' || answers.bloating === 'medium') issues.push('bloating');
    if (answers.bowel === 'hard') issues.push('constipation');
    if (answers.sleep === 'insomnia') issues.push('insomnia');
    if (answers.heat === 'high') issues.push('heat');

    return {
        digestion: digestionStatus,
        hydration: hydrationStatus,
        energy: energyStatus,
        sleep: sleepStatus,
        issues: issues,
        goal: answers.goal || 'maintain'
    };
}

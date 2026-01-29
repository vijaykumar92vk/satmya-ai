export function calculateDosha(answers) {
    // answers is an object or array { questionId: 'Vata' | 'Pitta' | 'Kapha' }
    // We assume the stored value is just the type string "Vata", "Pitta", "Kapha"

    let scores = { Vata: 0, Pitta: 0, Kapha: 0 };

    Object.values(answers).forEach(type => {
        if (scores[type] !== undefined) {
            scores[type] += 2; // +2 per answer as per rules
        }
    });

    // Determine Dominant
    const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
    const primary = sorted[0][0];
    const secondary = sorted[1][0];

    // Determine Agni
    let agni = "";
    if (primary === "Vata") agni = "Vishama Agni";
    else if (primary === "Pitta") agni = "Tikshna Agni";
    else if (primary === "Kapha") agni = "Manda Agni";
    else agni = "Sama Agni"; // Fallback

    return {
        scores,
        primary,
        secondary,
        agni
    };
}

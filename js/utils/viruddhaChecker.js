import { viruddhaRules } from '../data/viruddha.js';

export function checkViruddha(inputText) {
    if (!inputText) return null;

    const lowerInput = inputText.toLowerCase();

    // Find rule where ALL keywords are present in the input
    const distinctMatches = viruddhaRules.filter(rule => {
        // Check if every keyword in the rule exists in the input string
        return rule.keywords.every(keyword => lowerInput.includes(keyword.toLowerCase()));
    });

    return distinctMatches;
}

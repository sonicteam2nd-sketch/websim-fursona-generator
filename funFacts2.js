// Import all fact categories
import { 
  ageFacts,
  speciesSpecificFacts,
  genderSpecificFacts,
  generalFacts,
  evilFacts 
} from './facts/index.js';

export function getFunFact(age, isEvil, speciesGroup, gender) {
  if (isEvil) return evilFacts[Math.floor(Math.random() * evilFacts.length)];
  
  // Check for gender-specific facts
  if (gender) {
    const genderFact = genderSpecificFacts.getGenderFact(gender);
    if (genderFact) return genderFact;
  }
  
  // Get age-appropriate facts
  const ageFact = ageFacts.getAgeFact(age);
  
  // 50% chance of species-specific fact if species group is provided
  if (speciesGroup && speciesGroup !== 'all' && Math.random() < 0.5) {
    const speciesFact = speciesSpecificFacts.getSpeciesFact(speciesGroup);
    if (speciesFact) return speciesFact;
  }

  // Otherwise use age-appropriate or general fact
  return Math.random() < 0.8 
    ? ageFact
    : generalFacts[Math.floor(Math.random() * generalFacts.length)];
}

export function getMultipleFunFacts(age, isEvil, speciesGroup, count, gender) {
  const facts = new Set();
  while (facts.size < count) {
    facts.add(getFunFact(age, isEvil, speciesGroup, gender));
  }
  return Array.from(facts);
}
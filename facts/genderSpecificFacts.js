const tomboyFacts = [
  "Total tomboy - prefers playing in the mud",
  "Always chosen last for dress-up but first for sports",
  "Would rather climb trees than attend tea parties",
  "Proudly keeps bugs in their pockets",
  "Never met a mud puddle they didn't like",
  "Expert at keeping up with the boys",
  "Trades ribbons for skateboard gear",
  "More interested in wrestling than ballet",
  "Has a collection of toy cars instead of dolls",
  "Leads the neighborhood football games",
  "Known for epic tree climbing skills",
  "Prefers baseball caps to tiaras",
  "Champion of schoolyard roughhousing",
  "Keeps tools in their purse instead of makeup",
  "Would rather play video games than dress shopping"
];

const femFacts = [
  "Loves wearing cute skirts and dresses",
  "Expert at applying makeup",
  "Collects pastel-colored accessories",
  "Known for their graceful movements",
  "Rocks platform shoes with confidence",
  "Takes pride in their perfectly styled hair",
  "Always coordinating cute outfits",
  "Has the most fabulous nail polish collection",
  "Teaches others how to be fabulous",
  "Known for their elegant mannerisms",
  "Master of the perfect selfie pose",
  "Has an impressive ribbon collection",
  "Expert at accessorizing outfits",
  "Famous for their kawaii fashion sense",
  "Rocks thigh-high socks like nobody else"
];

export default {
  getGenderFact(gender) {
    // 15% chance for gender-specific facts
    if (Math.random() >= 0.15) return null;
    
    if (gender === "Female" || gender.includes("fem")) {
      return tomboyFacts[Math.floor(Math.random() * tomboyFacts.length)];
    }
    
    if (gender === "Male" || gender.includes("masc")) {
      return femFacts[Math.floor(Math.random() * femFacts.length)];
    }
    
    return null;
  }
};
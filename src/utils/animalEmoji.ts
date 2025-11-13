export const getAnimalEmoji = (animal: string): string => {
  const map: Record<string, string> = {
    dog: "🐶",
    cat: "🐱",
    fox: "🦊",
    lion: "🦁",
    rabbit: "🐰",
    panda: "🐼",
    tiger: "🐯",
    bear: "🐻",
    owl: "🦉",
  };
  return map[animal.toLowerCase()] || "👤";
};

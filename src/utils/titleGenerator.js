export const BUILDER_TITLES = [
  "🌴 Chief Vibing Officer",
  "⚡ 10x Kernel Surfer",
  "🔥 Sunburnt Code Monk",
  "🚀 Beachside Bug Hunter",
  "🌊 Coconut Powered Hacker",
  "💻 Midnight Deployer",
  "🏖️ Sandcastle Architect",
  "🧠 LLM Wave Rider",
  "🕶️ Web3 Sunbather",
  "🍹 Prompt Engineer & Chill",
  "🥥 Solana Shaka Dev",
  "🍍 Async Beach Bum",
  "🐚 Fullstack Tide Coder",
  "🏝️ Shaka Script Master",
  "🍺 Hackathon Sunset Survivor"
];

export const getRandomTitle = () => {
  const index = Math.floor(Math.random() * BUILDER_TITLES.length);
  return BUILDER_TITLES[index];
};

export const STACK_OPTIONS = [
  "Fullstack & AI",
  "Solana / Rust",
  "Frontend & UI/UX",
  "Backend & Systems",
  "Vibe Coder",
  "Smart Contracts",
  "Mobile / Flutter",
  "DevOps & Cloud"
];

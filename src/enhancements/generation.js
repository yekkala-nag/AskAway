// Re-export the canonical generation module (src/aiGenTools/generation.js).
// Kept as a stable path for the Enhancements tab; the implementation lives in
// one place so instruction/validation changes apply to every generation panel.
export { CHAT_TYPES, generateArtifact, generateImage } from '../aiGenTools/generation.js';

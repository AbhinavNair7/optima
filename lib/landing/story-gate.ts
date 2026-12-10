// Where the landing report story runs pinned. Phones, short screens and reduced motion get the static story.
// Shared by the pre-paint gate script (server) and the scene (client). The CSS side is the
// `story-pinned` variant in app/globals.css, which also needs `data-story` on <html>.
export const STORY_PIN_QUERY =
  "(min-width: 1024px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)";

// Runs before the story paints, so the pinned layout shows with no swap. If the scene has not
// started (data-story="live") a few seconds after load, the script falls back to the static story,
// so a failed script bundle never leaves a frozen stage over hidden steps.
export const STORY_GATE_SCRIPT = `(function(){var d=document.documentElement;if(!window.matchMedia(${JSON.stringify(
  STORY_PIN_QUERY,
)}).matches)return;d.dataset.story="pinned";window.addEventListener("load",function(){setTimeout(function(){if(d.dataset.story==="pinned")delete d.dataset.story},4000)})})();`;

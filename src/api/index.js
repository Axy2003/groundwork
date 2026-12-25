/**
 * Data layer. Every page reads and writes through this file only.
 *
 * Today: content ships with the site and progress lives in localStorage,
 * so the static build runs on GitHub Pages with no server.
 *
 * Later: set VITE_API_URL (e.g. https://api.example.com) at build time and
 * the same calls go to your backend instead. Expected endpoints:
 *   GET  /roadmap   -> { nodes, edges, phases }   (same shape as src/data/roadmap.json)
 *   GET  /content   -> { [topicId]: TopicContent } (same shape as src/content/*.js)
 *   GET  /progress  -> { done, notes, drill, last } for the signed-in user
 *   PUT  /progress  <- same object
 */
const API = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");
const KEY = "groundwork.v1";

async function get(path) {
  const r = await fetch(API + path, { credentials: "include" });
  if (!r.ok) throw new Error(`GET ${path} failed: ${r.status}`);
  return r.json();
}

export const api = {
  usesBackend: Boolean(API),

  async getRoadmap() {
    if (API) return get("/roadmap");
    return (await import("../data/roadmap.json")).default;
  },

  async getContent() {
    if (API) return get("/content");
    return (await import("../content/index.js")).default;
  },

  async loadProgress() {
    if (API) return get("/progress");
    try { return JSON.parse(localStorage.getItem(KEY)) || null; } catch { return null; }
  },

  async saveProgress(progress) {
    if (API) {
      await fetch(API + "/progress", {
        method: "PUT", credentials: "include",
        headers: { "Content-Type": "application/json" }, body: JSON.stringify(progress),
      });
      return;
    }
    localStorage.setItem(KEY, JSON.stringify(progress));
  },
};

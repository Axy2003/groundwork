export const LEVELS = { basic: "Basic", core: "Core", advanced: "Advanced" };
export const trackVar = t => `var(--t-${t.toLowerCase().replace(/[^a-z]+/g, "-")})`;

const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
// Tiny inline formatter for content strings: `code`, **bold**, blank line = new paragraph.
export const fmt = s => esc(s).replace(/`([^`]+)`/g, "<code>$1</code>").replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
export const Rich = ({ text, as: Tag = "span", ...rest }) => <Tag {...rest} dangerouslySetInnerHTML={{ __html: fmt(text) }} />;
export const Paras = ({ text }) => String(text).split(/\n\n+/).map((p, i) => <Rich key={i} as="p" text={p} />);

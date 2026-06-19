/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * Generates an SVG avatar inline Data URL representing the user's initials.
 * Employs a text-to-color hash to select a consistent high-contrast background.
 */
export function generateAvatar(name) {
  const initials = name
    .trim()
    .split(/\s+/)
    .map(part => part[0])
    .join('')
    .substring(0, 2)
    .toUpperCase() || 'U';

  const pallete = [
    '#003d9b', // Primary Deep Slate Blue
    '#732f00', // Terracotta Amber
    '#0052cc', // Vibrant Interactive Blue
    '#505f76', // Muted Cool Slate
    '#111c2d', // Dark Ink
    '#ba1a1a', // Rich Safety Red
    '#0b56d0', // Standard Cobalt
  ];

  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  const colorIndex = Math.abs(hash) % pallete.length;
  const bgColor = pallete[colorIndex];

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
      <circle cx="50" cy="50" r="50" fill="${bgColor}" />
      <text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="36" font-weight="700" fill="#ffffff">${initials}</text>
    </svg>
  `.trim();

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

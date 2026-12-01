export type Theme = "light" | "dark";

/** localStorage key for a visitor's explicit theme choice. */
export const THEME_STORAGE_KEY = "ktw-theme";

/**
 * Runs in <head> before first paint: applies the saved choice, or the
 * operating system's preference when the visitor has not chosen one.
 * See node_modules/next/dist/docs/01-app/02-guides/preventing-flash-before-hydration.md
 */
export const themeInitScript = `(function(){try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");if(t!=="light"&&t!=="dark")t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;

import { themes, themeStorageKey } from "./config";

const ids = JSON.stringify(themes.map((theme) => theme.id));

// Runs while the HTML is parsed, so a saved theme is applied before first paint.
const script = `(function(){try{var t=localStorage.getItem("${themeStorageKey}");if(${ids}.indexOf(t)>-1)document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;

export const ThemeScript = () => <script dangerouslySetInnerHTML={{ __html: script }} />;

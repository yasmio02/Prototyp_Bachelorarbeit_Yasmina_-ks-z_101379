import { updateProgressDisplay } from "./progress-manager.js";

updateProgressDisplay();
window.addEventListener("pageshow", updateProgressDisplay);

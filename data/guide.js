// Who guides visitors on both the guide and the story pages.
// "boy"  = the little guide (小导游), pictures in story/img/boy/
// "lion" = Windy the red lion (小小), kept as a backup in story/img/windy/
// Change this one word to switch the pictures, names and wording everywhere.
window.GUIDE = "boy";

window.guideImg = (name) => `img/${GUIDE === "lion" ? "windy" : "boy"}/${name}.webp`; // relative to story/
document.documentElement.classList.add("guide-" + GUIDE);

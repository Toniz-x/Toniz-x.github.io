const buttonTheme = document.querySelector(".buttonTheme");
const html = document.documentElement;
const savedTheme = localStorage.getItem("theme");

if (savedTheme) {
	html.dataset.theme = savedTheme;
}

buttonTheme.addEventListener("click", () => {
	const newTheme = html.dataset.theme === "dark" ? "light" : "dark";
	html.dataset.theme = newTheme;
	localStorage.setItem("theme", newTheme);
});
const btn = document.getElementById("toggleTheme");

btn.onclick = () => {
    document.body.classList.toggle("dark");
    document.body.classList.toggle("forest");
};

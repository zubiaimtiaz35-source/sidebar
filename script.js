let btn = document.getElementById("openBtn");
let sidebar = document.querySelector(".sidebar");
let overlay = document.getElementById("overlay");

btn.addEventListener("click", () => {
    sidebar.classList.toggle("open");

    if (sidebar.classList.contains("open")) {
        overlay.style.display = "block";
    } else {
        overlay.style.display = "none";
    }
});

overlay.addEventListener("click", () => {
    sidebar.classList.remove("open");
    overlay.style.display = "none";
});

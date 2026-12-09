
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("light");

    themeBtn.textContent =
        document.body.classList.contains("light") ? "🌙" : "☀️";
});

const modal = document.getElementById("profileModal");
const closeModal = document.getElementById("closeModal");
const doneBtn = document.getElementById("doneBtn");

const modalName = document.getElementById("modalName");
const modalRole = document.getElementById("modalRole");
const modalInfo = document.getElementById("modalInfo");

document.querySelectorAll(".profile-btn").forEach(button => {
    button.addEventListener("click", () => {
        modalName.textContent = button.dataset.name;
        modalRole.textContent = button.dataset.role;
        modalInfo.textContent = button.dataset.info;

        modal.style.display = "flex";
    });
});

function closeProfile() {
    modal.style.display = "none";
}

closeModal.addEventListener("click", closeProfile);
doneBtn.addEventListener("click", closeProfile);

modal.addEventListener("click", event => {
    if (event.target === modal) {
        closeProfile();
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeProfile();
    }
});

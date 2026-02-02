// ================= PAGE LOADER =================
var shopSection = document.querySelector(".shop-section");
var loadingSection = document.getElementById("loadingSection");

// Hide products initially
shopSection.style.display = "none";

// Show loader for 1.3 seconds
window.onload = function () {
    setTimeout(function () {
        loadingSection.style.display = "none";
        shopSection.style.display = "flex";
    }, 1300);
};

// Back to Top functionality
document.querySelector(".foot-panel1").onclick = function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
};


var signInBox = document.querySelector(".nav-signin");
var signInText = signInBox.querySelector("span");
var logoutOverlay = document.getElementById("logoutOverlay");
var cancelBtn = document.getElementById("cancelLogout");
var confirmBtn = document.getElementById("confirmLogout");

if (localStorage.getItem("username")) {
    signInText.innerText = "Hello, " + localStorage.getItem("username");
} else {
    signInText.innerText = "Hello, sign in";
}

signInBox.onclick = function () {
    if (localStorage.getItem("username")) {
        logoutOverlay.style.display = "flex";
    } else {
        window.location.href = "login.html";
    }
};

cancelBtn.onclick = function () {
    logoutOverlay.style.display = "none";
};

confirmBtn.onclick = function () {
    localStorage.removeItem("username");
    window.location.href = "login.html";
};

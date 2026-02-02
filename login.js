var loginBtn = document.getElementById("loginBtn");
var usernameInput = document.getElementById("username");
var errorMsg = document.getElementById("error-msg");

loginBtn.onclick = function () {
    var name = usernameInput.value.trim();

    if (name === "") {
        errorMsg.innerText = "Please enter your name";
        return;
    }

    localStorage.setItem("username", name);
    window.location.href = "index.html";
};

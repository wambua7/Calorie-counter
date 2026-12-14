//login declaration
const loginForm = document.getElementById("login-form");
const loginUsername = document.getElementById("login-username");
const loginPasscode = document.getElementById("login-passcode");
const loginBtn = document.getElementById("login-btn");

loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    checkInput();
})

function checkInput () {
    const password = loginPasscode.value.trim();
    const username = loginUsername.value.trim();

    if (username === "")
        alert ("Enter a username")
        if (password.length < 8){
            alert("The password entered should be 8 characters or more")
        }
    else {
        console.log(`Welcome back ${username}`);
        window.location.href = "features.html";
    }
}
// loginBtn.addEventListener("click",checkInput);
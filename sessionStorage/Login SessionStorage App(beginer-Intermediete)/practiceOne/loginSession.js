const email = document.getElementById("email")
const login = document.getElementById("login")
const page = document.getElementById("page")
const dpage = document.getElementById("dpage")
const welcome = document.getElementById("welcome")
const timer = document.getElementById("timer")

let getEmail = null;
let time = 10;

login.onclick = () => {
    console.log("ami achi");
    sessionStorage.setItem("email", email.value)
    dashboard()

}

function dashboard() {
    getEmail = sessionStorage.getItem("email")
    if (getEmail) {
        page.style.display = "none"
        dpage.style.display = "block"
    }
    welcome.innerText = "Wlcome Back " + getEmail
    seeTimer()
    startIdleSystem()

}

window.onload = () => {
    getEmail = sessionStorage.getItem("email")
    if (getEmail) {
        dashboard()
    } else {
        page.style.display = "block"
    }
}

function logout() {
    sessionStorage.removeItem("email")
    getEmail = false;
    location.reload();

}

function startIdleSystem() {



    document.addEventListener("mousemove", resetTimer)
    document.addEventListener("keypress", resetTimer)
    document.addEventListener("scroll", resetTimer)
    document.addEventListener("click", resetTimer)
    document.addEventListener("touchstart", resetTimer)

}

function resetTimer() {
    time = 10;
}

function seeTimer() {
    clearTimer = setInterval(() => {
        time--;
        if (time <= 0) {
            clearInterval(clearTimer)
            autoLogout()
        }
        timer.innerText = time
    }, 1000)
}

function autoLogout() {
    sessionStorage.clear()
    location.reload()
    alert("You are log out due to inactivity")
}
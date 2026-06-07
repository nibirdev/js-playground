const loginPage = document.getElementById("loginPage")
const dashboard = document.getElementById("dashboard")

const usernameInput = document.getElementById("username")
const loginBtn = document.getElementById("loginBtn")
const logoutBtn = document.getElementById("logoutBtn")

const welcome = document.getElementById("welcome")
const countdownText = document.getElementById("countdown")
const lastLoginText = document.getElementById("lastLogin")

let idleTimer
let countdownTimer

const SESSION_TIME = 180 // seconds



// LOGIN

loginBtn.onclick = () => {

    let user = usernameInput.value.trim()

    if (user === "") {

        alert("Enter username")
        return

    }

    sessionStorage.setItem("user", user)

    let loginTime = Date.now()

    sessionStorage.setItem("loginTime", loginTime)

    showDashboard()

    startIdleSystem()

}



// SHOW DASHBOARD

function showDashboard() {

    let user = sessionStorage.getItem("user")

    if (user) {

        loginPage.style.display = "none"
        dashboard.style.display = "block"

        welcome.innerText = "Welcome " + user

        let loginTime = sessionStorage.getItem("loginTime")

        if (loginTime) {

            let date = new Date(parseInt(loginTime))

            lastLoginText.innerText = "Last Login: " + date.toLocaleTimeString()

        }

    }

}



// LOGOUT BUTTON

logoutBtn.onclick = () => {

    sessionStorage.removeItem("user")

    location.reload()

}



// PAGE LOAD CHECK

window.onload = () => {

    if (sessionStorage.getItem("user")) {

        showDashboard()

        startIdleSystem()

    }

}



// IDLE SYSTEM

function startIdleSystem() {

    resetTimer()

    document.addEventListener("mousemove", resetTimer)
    document.addEventListener("keypress", resetTimer)
    document.addEventListener("scroll", resetTimer)
    document.addEventListener("click", resetTimer)
    document.addEventListener("touchstart", resetTimer)

}



// RESET TIMER

function resetTimer() {

    clearTimeout(idleTimer)

    startCountdown()

    idleTimer = setTimeout(autoLogout, SESSION_TIME * 1000)

}



// COUNTDOWN TIMER

function startCountdown() {

    clearInterval(countdownTimer)

    let timeLeft = SESSION_TIME

    updateCountdown(timeLeft)

    countdownTimer = setInterval(() => {

        timeLeft--

        updateCountdown(timeLeft)

        if (timeLeft <= 0) {

            clearInterval(countdownTimer)

        }

    }, 1000)

}



function updateCountdown(seconds) {

    let min = Math.floor(seconds / 60)
    let sec = seconds % 60

    min = min < 10 ? "0" + min : min
    sec = sec < 10 ? "0" + sec : sec

    countdownText.innerText = min + ":" + sec

}



// AUTO LOGOUT

function autoLogout() {

    alert("Logged out due to inactivity")

    sessionStorage.clear()

    location.reload()

}
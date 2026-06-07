const userName = document.getElementById("username")
    // const submitLogin = document.getElementById("button")
const welcome = document.getElementById("welcome")


function submitLogin() {
    const user = userName.value
    sessionStorage.setItem("user", user)
    welcome.innerText = "WellCome " + user + " 🎉"

}
const userdata = sessionStorage.getItem("user")
if (userdata) {
    userName.value = userdata
    welcome.innerText = "WellCome " + userdata + " 🎉"
}

// Theme Change(Light and dark)

const darkBtn = document.getElementById("darkBtn")
const lightBtn = document.getElementById("lightBtn")

darkBtn.onclick = () => {

    document.body.classList.add("dark")
    sessionStorage.setItem("theme", "dark")

}
lightBtn.onclick = () => {

    document.body.classList.remove("dark")
    sessionStorage.setItem("theme", "light")

}

const theme = sessionStorage.getItem("theme")

if (theme == "dark") {
    document.body.classList.add("dark")
}

const formOne = document.getElementById("form-1")
const formTwo = document.getElementById("form-2")

function nextForm() {
    formOne.style.display = "none"
    formTwo.style.display = "block"
}

const formName = document.getElementById("formName")
const formEmail = document.getElementById("formEmail")

function submitForm() {
    sessionStorage.setItem("formName", formName.value)
    sessionStorage.setItem("formEmail", formEmail.value)
}

const getName = document.getElementById("formName")
const getEmail = document.getElementById("formEmail")
if (getName) {
    getName.value = sessionStorage.getItem("formName")
    getEmail.value = sessionStorage.getItem("formEmail")
}
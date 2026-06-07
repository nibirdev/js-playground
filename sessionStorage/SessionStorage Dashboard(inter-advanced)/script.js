// LOGIN

const usernameInput = document.getElementById("username")
const loginBtn = document.getElementById("loginBtn")
const welcome = document.getElementById("welcome")

loginBtn.onclick = () => {

    let user = usernameInput.value

    sessionStorage.setItem("user", user)

    welcome.innerText = "Welcome " + user

}


// LOAD LOGIN

let savedUser = sessionStorage.getItem("user")

if (savedUser) {
    welcome.innerText = "Welcome " + savedUser
    usernameInput.value = savedUser
}


// THEME SYSTEM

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


// LOAD THEME

let theme = sessionStorage.getItem("theme")

if (theme === "dark") {

    document.body.classList.add("dark")

}


// MULTI STEP FORM

const nameInput = document.getElementById("name")
const emailInput = document.getElementById("email")

const step1 = document.getElementById("step1")
const step2 = document.getElementById("step2")

const nextBtn = document.getElementById("nextBtn")
const submitBtn = document.getElementById("submitBtn")

const statusText = document.getElementById("status")


// LOAD SAVED DATA

let savedName = sessionStorage.getItem("name")
let savedEmail = sessionStorage.getItem("email")

if (savedName) {

    nameInput.value = savedName

}

if (savedEmail) {

    emailInput.value = savedEmail

    step1.style.display = "none"
    step2.style.display = "block"

}


// SAVE INPUT

nameInput.oninput = () => {

    sessionStorage.setItem("name", nameInput.value)

}

emailInput.oninput = () => {

    sessionStorage.setItem("email", emailInput.value)

}


// STEP CHANGE

nextBtn.onclick = () => {

    step1.style.display = "none"
    step2.style.display = "block"

}


// SUBMIT

submitBtn.onclick = () => {

    statusText.innerText = "Form Submitted Successfully"

}


// API CACHE

const loadPosts = document.getElementById("loadPosts")
const postList = document.getElementById("postList")

function displayPosts(posts) {

    postList.innerHTML = ""

    posts.slice(0, 5).forEach(p => {

        let li = document.createElement("li")

        li.innerText = p.title

        postList.appendChild(li)

    })

}


// LOAD CACHE ON REFRESH

let cachedPosts = sessionStorage.getItem("posts")

if (cachedPosts) {

    displayPosts(JSON.parse(cachedPosts))

}


loadPosts.onclick = async() => {

    let cached = sessionStorage.getItem("posts")

    if (cached) {

        displayPosts(JSON.parse(cached))

    } else {

        let res = await fetch("https://jsonplaceholder.typicode.com/posts")

        let data = await res.json()

        sessionStorage.setItem("posts", JSON.stringify(data))

        displayPosts(data)

    }

}


// CART SYSTEM

const cartCount = document.getElementById("cartCount")
const addCart = document.getElementById("addCart")

let cart = sessionStorage.getItem("cart")

cart = cart ? parseInt(cart) : 0

cartCount.innerText = cart


addCart.onclick = () => {

    cart++

    sessionStorage.setItem("cart", cart)

    cartCount.innerText = cart

}
// THEME

const darkBtn = document.getElementById("dark")
const lightBtn = document.getElementById("light")

if (getCookie("theme") === "dark") {
    document.body.classList.add("dark")
}

if (darkBtn) {
    darkBtn.onclick = () => {

        document.body.classList.add("dark")
        setCookie("theme", "dark", 30)

    }
}

if (lightBtn) {
    lightBtn.onclick = () => {

        document.body.classList.remove("dark")
        setCookie("theme", "light", 30)

    }
}

// USERNAME

const saveUser = document.getElementById("saveUser")
const username = document.getElementById("username")

if (username) {

    let saved = getCookie("username")

    if (saved) {
        username.value = saved
    }

}

if (saveUser) {

    saveUser.onclick = () => {

        setCookie("username", username.value, 7)

    }

}

// VISIT COUNTER

let visits = getCookie("visits")

if (!visits) {
    visits = 1
} else {
    visits = parseInt(visits) + 1
}

setCookie("visits", visits, 7)

const visitText = document.getElementById("visit")

if (visitText) {
    visitText.innerText = "Total Visits: " + visits
}

// COOKIE CONSENT

const banner = document.getElementById("cookieBanner")
const accept = document.getElementById("accept")

if (getCookie("cookie_consent")) {
    banner.style.display = "none"
}

if (accept) {
    accept.onclick = () => {

        setCookie("cookie_consent", "true", 30)

        banner.style.display = "none"

    }
}

// RECENT PAGE

let recent = getCookie("recent_pages")

let pages = []

if (recent) {
    pages = JSON.parse(recent)
}

let currentPage = window.location.pathname.split("/").pop()

if (currentPage === "") {
    currentPage = "index.html"
}

if (!pages.includes(currentPage)) {
    pages.push(currentPage)
}

setCookie("recent_pages", JSON.stringify(pages), 1)

const recentList = document.getElementById("recentList")

if (recentList) {

    pages.forEach(page => {

        let li = document.createElement("li")
        li.innerText = page

        recentList.appendChild(li)

    })

}

// cookie delete

const deleteUser = document.getElementById("deleteUser")


deleteUser.onclick = () => {

    deleteCookie("username")
    username.value = ""

    alert("Username cookie deleted")

}

// delete all cookie
const deleteAll = document.getElementById("deleteAll")

if (deleteAll) {

    deleteAll.onclick = () => {

        let cookies = document.cookie.split(";")

        cookies.forEach(cookie => {

            let name = cookie.split("=")[0].trim()

            document.cookie = name + "=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;"

        })

        alert("All cookies deleted")

        location.reload()

    }

}
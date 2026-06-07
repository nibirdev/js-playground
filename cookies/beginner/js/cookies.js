function setCookie(name, value, days) {

    let expires = ""

    if (days) {
        let date = new Date()
        date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000))
        expires = "; expires=" + date.toUTCString()
    }

    document.cookie = name + "=" + value + expires + "; path=/"
    console.log(document.cookie)
}

function getCookie(name) {

    let nameEQ = name + "="
    let ca = document.cookie.split(";")

    for (let i = 0; i < ca.length; i++) {

        let c = ca[i].trim()

        if (c.indexOf(nameEQ) == 0) {
            return c.substring(nameEQ.length)
        }

    }

    return null
}

function deleteCookie(name) {
    document.cookie = name + '=; Max-Age=-99999999;'
}
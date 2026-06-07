const fetchBtn = document.getElementById("fetchBtn");
const clearBtn = document.getElementById("clearBtn");
const postsDiv = document.getElementById("posts");
const statusText = document.getElementById("status");
const countdownText = document.getElementById("countdown");
const cacheSizeText = document.getElementById("cacheSize");
const loader = document.getElementById("loader");

const CACHE_KEY = "postsCache";
const CACHE_TIME = 10000;

let countdownInterval;


// loader show
function showLoader() {
    loader.classList.remove("hidden");
}

// loader hide
function hideLoader() {
    loader.classList.add("hidden");
}


// cache size calculation
function calculateCacheSize() {

    let data = localStorage.getItem(CACHE_KEY);

    if (!data) {
        cacheSizeText.textContent = "0 KB";
        return;
    }

    let size = new Blob([data]).size;

    cacheSizeText.textContent = (size / 1024).toFixed(2) + " KB";
}


// countdown timer
// function startCountdown(expiry) {

//     clearInterval(countdownInterval);

//     countdownInterval = setInterval(() => {

//         let remaining = expiry - Date.now();
//         console.log(remaining);
//         let timeCount = Math.floor(remaining / 1000);
//         console.log(timeCount);

//         if (timeCount <= 0) {

//             countdownText.textContent = "Expired";

//             localStorage.removeItem(CACHE_KEY);

//             clearInterval(countdownInterval);

//             statusText.textContent = "Cache expired automatically";

//             return;
//         }

//         countdownText.textContent = timeCount + " sec";

//     }, 1000);
// }

// function startCountdown(expiry) {

//     clearInterval(countdownInterval);

//     function updateCountdown() {

//         let remaining = expiry - Date.now();
//         console.log(remaining);
//         let timeCount = Math.ceil(remaining / 1000);
//         console.log(timeCount);

//         if (timeCount <= 0) {

//             countdownText.textContent = "Expired";
//             localStorage.removeItem(CACHE_KEY);
//             clearInterval(countdownInterval);
//             statusText.textContent = "Cache expired automatically";
//             return;
//         }

//         countdownText.textContent = timeCount + " sec";
//     }

//     updateCountdown(); // instant update
//     countdownInterval = setInterval(updateCountdown, 1000);
// }

function startCountdown(expiry) {

    clearInterval(countdownInterval);

    function updateCountdown() {

        let remaining = expiry - Date.now();
        let timeCount = Math.ceil(remaining / 1000);

        if (timeCount <= 0) {

            countdownText.textContent = "Expired";
            localStorage.removeItem(CACHE_KEY);
            clearInterval(countdownInterval);
            statusText.textContent = "Cache expired automatically";
            return;
        }

        countdownText.textContent = timeCount + " sec";
    }

    updateCountdown();
    countdownInterval = setInterval(updateCountdown, 1000);
}


// random post function
function getRandomPosts(posts, count) {

    let shuffled = [...posts];

    for (let i = shuffled.length - 1; i > 0; i--) {

        let j = Math.floor(Math.random() * (i + 1));

        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    return shuffled.slice(0, count);
}



// display posts
function displayPosts(posts) {

    postsDiv.innerHTML = "";

    let randomPosts = getRandomPosts(posts, 5);

    randomPosts.forEach((post) => {

        let div = document.createElement("div");

        div.classList.add("post");

        div.textContent = post.title;

        postsDiv.appendChild(div);

    });
}


// fetch posts
async function fetchPosts() {

    let cachedData = localStorage.getItem(CACHE_KEY);

    if (cachedData) {

        let parsed = JSON.parse(cachedData);
        console.log(cachedData)
        console.log(parsed);

        if (Date.now() < parsed.expiry) {

            statusText.textContent = "Cache HIT 🔥";

            displayPosts(parsed.data);

            startCountdown(parsed.expiry);

            calculateCacheSize();

            return;
        }
    }

    statusText.textContent = "Data not found in Cache ❌. Fetching API";

    showLoader();

    const response = await fetch("https://jsonplaceholder.typicode.com/posts");

    const data = await response.json();

    hideLoader();

    const cacheObject = {
        data: data,
        savedAt: Date.now(),
        expiry: Date.now() + CACHE_TIME,
    };

    localStorage.setItem(CACHE_KEY, JSON.stringify(cacheObject));

    displayPosts(data);

    startCountdown(cacheObject.expiry);

    calculateCacheSize();
}

// clear cache
clearBtn.addEventListener("click", () => {

    localStorage.removeItem(CACHE_KEY);

    clearInterval(countdownInterval);

    postsDiv.innerHTML = "";

    statusText.textContent = "Cache cleared";

    countdownText.textContent = "Expired";

    cacheSizeText.textContent = "0 KB";
});

// fetch button
fetchBtn.addEventListener("click", fetchPosts);

// page load cache check
window.addEventListener("load", () => {

    let cachedData = localStorage.getItem(CACHE_KEY);

    if (!cachedData) return;

    let parsed = JSON.parse(cachedData);

    if (Date.now() < parsed.expiry) {

        statusText.textContent = "Loaded from Cache";

        displayPosts(parsed.data);

        startCountdown(parsed.expiry);

        calculateCacheSize();

    } else {

        localStorage.removeItem(CACHE_KEY);
    }
});
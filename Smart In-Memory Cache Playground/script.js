class Cache {
    constructor() {
        this.store = {};
        this.hits = 0;
        this.misses = 0;
    }

    set(key, value, ttl) {
        const expiry = Date.now() + ttl;
        this.store[key] = { value, expiry };
        console.log("SET:", key);
    }

    get(key) {
        const data = this.store[key];

        if (!data) {
            this.misses++;
            console.log("MISS:", key);
            return null;
        }

        if (Date.now() > data.expiry) {
            delete this.store[key];
            this.misses++;
            console.log("EXPIRED:", key);
            return null;
        }

        this.hits++;
        console.log("HIT:", key);
        return data.value;
    }

    delete(key) {
        delete this.store[key];
    }

    clear() {
        this.store = {};
    }

    stats() {
        return { hits: this.hits, misses: this.misses };
    }
}

const cache = new Cache();

const fetchBtn = document.getElementById("fetchBtn");
const deleteBtn = document.getElementById("deleteBtn");
const clearBtn = document.getElementById("clearBtn");
const output = document.getElementById("output");
const hitsDisplay = document.getElementById("hits");
const missesDisplay = document.getElementById("misses");
const statusDisplay = document.getElementById("status");

async function fetchPosts() {
    let data = cache.get("posts");

    if (data) {
        statusDisplay.textContent = "Cache HIT 🔥";
        updateStats();
        displayData(data);
        return;
    }

    statusDisplay.textContent = "Cache MISS ❌ Fetching...";
    updateStats();

    const response = await fetch("https://jsonplaceholder.typicode.com/posts");
    data = await response.json();

    cache.set("posts", data, 10000); // 10 sec TTL
    displayData(data);
}

function displayData(data) {
    output.innerHTML = "";
    data.slice(0, 5).forEach(post => {
        const p = document.createElement("p");
        p.textContent = post.title;
        output.appendChild(p);
    });
}

function updateStats() {
    const stats = cache.stats();
    hitsDisplay.textContent = stats.hits;
    missesDisplay.textContent = stats.misses;
}

fetchBtn.addEventListener("click", fetchPosts);

deleteBtn.addEventListener("click", () => {
    cache.delete("posts");
    statusDisplay.textContent = "Cache Deleted 🗑";
});

clearBtn.addEventListener("click", () => {
    cache.clear();
    statusDisplay.textContent = "All Cache Cleared 🧹";
});
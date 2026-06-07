const game = document.getElementById("game")

// Emoji list
let emojiList = ["🍎", "🍌", "🍇", "🍉", "🍒", "🥝", "🍍", "🍋"]

let firstCard = null
let secondCard = null
let isLocked = false


// ✅ Fisher-Yates Shuffle (Real Shuffle)
function shuffle(arr) {

    for (let i = arr.length - 1; i > 0; i--) {

        // random index from 0 to i
        let j = Math.floor(Math.random() * (i + 1))

        // swap
        let temp = arr[i]
        arr[i] = arr[j]
        arr[j] = temp
    }

    return arr
}


// Start Game
function startGame() {

    game.innerHTML = ""
    firstCard = null
    secondCard = null
    isLocked = false

    // Make pairs (16 cards)
    let allCards = [...emojiList, ...emojiList]

    // Shuffle properly
    allCards = shuffle(allCards)

    // Create cards
    for (let emoji of allCards) {

        let card = document.createElement("div")
        card.className = "card"
        card.innerText = "?"
        card.dataset.value = emoji

        card.onclick = function() {
            flipCard(card)
        }

        game.appendChild(card)
    }
}


// Flip logic
function flipCard(card) {

    // Stop if locked or same card clicked
    if (isLocked || card === firstCard) return

    // Show emoji
    card.innerText = card.dataset.value
    card.classList.add("show")

    // First card
    if (firstCard === null) {
        firstCard = card
        return
    }

    // Second card
    secondCard = card
    isLocked = true

    // Check match
    if (firstCard.dataset.value === secondCard.dataset.value) {

        firstCard = null
        secondCard = null
        isLocked = false

    } else {

        setTimeout(function() {

            firstCard.innerText = "?"
            secondCard.innerText = "?"
            firstCard.classList.remove("show")
            secondCard.classList.remove("show")

            firstCard = null
            secondCard = null
            isLocked = false

        }, 800)
    }
}


// Start automatically
startGame()
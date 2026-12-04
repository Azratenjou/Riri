// ---------- Elements ----------
const lock = document.getElementById("lock")
const lockIcon = document.getElementById("lockIcon")
const lockSub = document.getElementById("lockSub")
const dots = document.querySelectorAll("#dots .dot")
const keypad = document.getElementById("keypad")

const app = document.getElementById("app")
const wrapper = document.getElementById("wrapper")
const envelope = document.getElementById("envelope")
const letterInner = document.querySelector(".letter-inner")
const fade = document.querySelector(".letter-fade")

const CODE = "0217"
let entered = ""

// ---------- Lock screen ----------
function updateDots(){
    dots.forEach((d, i) => d.classList.toggle("filled", i < entered.length))
}

function resetEntry(message){
    entered = ""
    updateDots()
    lockSub.textContent = message || "Enter the code"
}

function shake(){
    lock.classList.add("shake")
    lockSub.textContent = "Try again"
    setTimeout(() => {
        lock.classList.remove("shake")
        resetEntry()
    }, 500)
}

function unlock(){
    lockIcon.classList.add("open")
    lock.classList.add("success")
    lockSub.textContent = "Unlocked"

    setTimeout(() => {
        lock.classList.add("fading")
        lock.setAttribute("aria-hidden", "true")
        lock.setAttribute("inert", "")

        app.classList.add("visible")
        app.removeAttribute("aria-hidden")
        app.removeAttribute("inert")
    }, 550)
}

function pressKey(key){
    if(lock.classList.contains("success") || lock.classList.contains("shake")) return

    if(key === "back"){
        entered = entered.slice(0, -1)
        updateDots()
        return
    }

    if(entered.length >= 4) return
    entered += key
    updateDots()

    if(entered.length === 4){
        if(entered === CODE){
            unlock()
        } else {
            setTimeout(shake, 150)
        }
    }
}

keypad.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-k]")
    if(btn) pressKey(btn.dataset.k)
})

document.addEventListener("keydown", (e) => {
    if(lock.hasAttribute("inert")) return
    if(e.key >= "0" && e.key <= "9") pressKey(e.key)
    else if(e.key === "Backspace") pressKey("back")
})

// ---------- Envelope ----------
function toggleEnvelope(){
    const isOpen = wrapper.classList.toggle("open")
    envelope.setAttribute("aria-expanded", String(isOpen))
    if(isOpen) requestAnimationFrame(checkFade)
}

envelope.addEventListener("click", toggleEnvelope)
envelope.addEventListener("keydown", (e) => {
    if(e.key === "Enter" || e.key === " "){
        e.preventDefault()
        toggleEnvelope()
    }
})

function checkFade(){
    if(!letterInner || !fade) return
    const hasMore = letterInner.scrollHeight - letterInner.clientHeight > 4
    fade.style.opacity = hasMore ? "1" : "0"
}

if(letterInner){
    letterInner.addEventListener("scroll", () => {
        const atBottom = letterInner.scrollHeight - letterInner.scrollTop - letterInner.clientHeight < 4
        fade.style.opacity = atBottom ? "0" : "1"
    })
}

window.addEventListener("resize", () => {
    if(wrapper.classList.contains("open")) checkFade()
})

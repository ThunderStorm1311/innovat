const audio = document.getElementById("audio-player")
const songs = [
  {
    title: "HARDSTONE PINK",
    file: "Hardstone Plastic - Don Toliver ft. Barbie.mp3",
    duration: "9:41"
  },
  {
    title: "E85",
    file: "E85.mp3",
    duration: "2:33"
  },
  {
    title: "NO POLE",
    file: "Don Toliver - No Pole (lyrics).mp3",
    duration: "3:07"
  },
  {
    title: "Body",
    file: "Body.mp3",
    duration: "2:35"
  }
]

const trackElements = document.querySelectorAll(".track")

const mainPlayBtn = document.querySelector(".action-bar .play-btn")
const bottomPlayBtn = document.querySelector(".player-center .play-btn")

const nextBtn = document.querySelector('[aria-label="Next"]')
const prevBtn = document.querySelector('[aria-label="Previous"]')
const repeatBtn = document.querySelector('[aria-label="Repeat"]')

const shuffleBtn =
  document.querySelector(
    '.action-bar .shuffle'
  )

let shuffle = false

const progressBar = document.querySelector(".progress-bar")
const progressFill = document.querySelector(".progress-fill")

const volumeBar = document.querySelector(".volume-bar")
const volumeFill = document.querySelector(".volume-fill")

const currentTimeText = document.querySelectorAll(".time")[0]

let currentTrack = 0
let isPlaying = false
let repeat = false
function loadTrack(index) {

  currentTrack = index

  audio.src = songs[index].file

  document.querySelector(".player-title").textContent =
    songs[index].title

  document.querySelector(".player-sub").innerHTML =
    `Music video • Don Toliver`

  document.querySelectorAll(".track").forEach(track => {
    track.classList.remove("active-track")
  })

  trackElements[index].classList.add("active-track")
}
function updatePlayButtons() {

  const icons = document.querySelectorAll(
    ".player-center .play-btn, .action-bar .play-btn"
  )

  icons.forEach(btn => {

    btn.innerHTML = isPlaying
      ? `<!-- pause svg -->`
      : `<!-- play svg -->`

  })

}

function playTrack() {

  audio.play()
  isPlaying = true
  updatePlayButtons()

}

function pauseTrack() {

  audio.pause()
  isPlaying = false
  updatePlayButtons()

}

function togglePlay() {
  isPlaying ? pauseTrack() : playTrack()
}
function nextTrack() {

  if (shuffle) {

    let randomTrack =
      Math.floor(Math.random() * songs.length)

    while (randomTrack === currentTrack) {

      randomTrack =
        Math.floor(Math.random() * songs.length)

    }

    currentTrack = randomTrack

  } else {

    currentTrack++

    if (currentTrack >= songs.length) {
      currentTrack = 0
    }

  }

  loadTrack(currentTrack)
  playTrack()

}

function prevTrack() {

  currentTrack--

  if (currentTrack < 0) {
    currentTrack = songs.length - 1
  }

  loadTrack(currentTrack)
  playTrack()
}
trackElements.forEach((track, index) => {

  track.addEventListener("click", () => {

    loadTrack(index)
    playTrack()

  })

})
mainPlayBtn.addEventListener("click", togglePlay)
bottomPlayBtn.addEventListener("click", togglePlay)

nextBtn.addEventListener("click", nextTrack)
prevBtn.addEventListener("click", prevTrack)
repeatBtn.addEventListener("click", () => {

  repeat = !repeat

  repeatBtn.classList.toggle(
    "active-control",
    repeat
  )

})
shuffleBtn.addEventListener("click", () => {

  shuffle = !shuffle

  shuffleBtn.classList.toggle(
    "active-control",
    shuffle
  )

})
audio.addEventListener("ended", () => {

  if (repeat) {
    playTrack()
  } else {
    nextTrack()
  }

})
audio.addEventListener("timeupdate", () => {

  const progress =
    (audio.currentTime / audio.duration) * 100

  progressFill.style.width = `${progress}%`

  const minutes =
    Math.floor(audio.currentTime / 60)

  const seconds =
    Math.floor(audio.currentTime % 60)
      .toString()
      .padStart(2, "0")

  currentTimeText.textContent =
    `${minutes}:${seconds}`

})

progressBar.addEventListener("click", e => {

  const width = progressBar.clientWidth

  const clickX = e.offsetX

  audio.currentTime =
    (clickX / width) * audio.duration

})
audio.volume = 0.65

volumeBar.addEventListener("click", e => {

  const width = volumeBar.clientWidth

  const clickX = e.offsetX

  const volume = clickX / width

  audio.volume = volume

  volumeFill.style.width =
    `${volume * 100}%`

})
loadTrack(0)
window.addEventListener("load", () => {

  gsap.from(".topbar", {
    y: -40,
    opacity: 0,
    duration: 1,
    ease: "power4.out"
  })

  gsap.from(".left-rail", {
    x: -80,
    opacity: 0,
    duration: 1,
    ease: "power4.out"
  })

  gsap.from(".hero", {
    scale: .96,
    opacity: 0,
    duration: 1.2,
    ease: "power4.out"
  })

  gsap.from(".track", {
    y: 30,
    opacity: 0,
    stagger: .08,
    duration: .8,
    delay: .3,
    ease: "power3.out"
  })

  gsap.from(".artist-pick", {
    x: 60,
    opacity: 0,
    duration: 1,
    delay: .5,
    ease: "power4.out"
  })

  gsap.from(".player", {
    y: 80,
    opacity: 0,
    duration: 1,
    delay: .7,
    ease: "power4.out"
  })

})
const notifBtn =
  document.querySelector('[aria-label="Notifications"]')

const friendsBtn =
  document.querySelector('[aria-label="Friends"]')

const notifPanel =
  document.querySelector(".notification-panel")

const friendsPanel =
  document.querySelector(".friends-panel")

function openPanel(panel) {

  panel.style.display = "block"
  panel.style.pointerEvents = "auto"

  gsap.fromTo(
    panel,

    {
      opacity: 0,
      scale: 0.92
    },

    {
      opacity: 1,
      scale: 1,
      duration: 0.45,
      ease: "power4.out"
    }
  )

}

function closePanel(panel) {

  gsap.to(panel, {

    opacity: 0,
    scale: 0.92,
    duration: 0.35,
    ease: "power4.in",

    onComplete: () => {

      panel.style.display = "none"
      panel.style.pointerEvents = "none"

    }

  })

}

notifBtn.addEventListener("click", () => {

  if (notifPanel.style.display === "block") {
    closePanel(notifPanel)
  } else {
    openPanel(notifPanel)
  }

})

friendsBtn.addEventListener("click", () => {

  if (friendsPanel.style.display === "block") {
    closePanel(friendsPanel)
  } else {
    openPanel(friendsPanel)
  }

})
document.querySelectorAll(".panel-close")
.forEach(btn => {

  btn.addEventListener("click", () => {

    closePanel(btn.closest(".floating-panel"))

  })

})

document.querySelectorAll(".panel-minimize")
.forEach(btn => {

  btn.addEventListener("click", () => {

    closePanel(btn.closest(".floating-panel"))

  })

})
document.querySelector(".listen-now-btn")
.addEventListener("click", () => {

  loadTrack(0)
  playTrack()

})
audio.addEventListener("error", () => {

  console.log(
    "MP3 file missing or wrong filename:",
    audio.src
  )

})
const panels =
  document.querySelectorAll(".floating-panel")

panels.forEach(panel => {

  const handle =
    panel.querySelector(".drag-handle")

  let isDragging = false

  let startX = 0
  let startY = 0

  let initialLeft = 0
  let initialTop = 0

  handle.addEventListener("mousedown", e => {

    isDragging = true

    startX = e.clientX
    startY = e.clientY

    initialLeft = panel.offsetLeft
    initialTop = panel.offsetTop

    document.body.style.userSelect = "none"

  })

  document.addEventListener("mousemove", e => {

    if (!isDragging) return

    const dx = e.clientX - startX
    const dy = e.clientY - startY

    panel.style.left =
      `${initialLeft + dx}px`

    panel.style.top =
      `${initialTop + dy}px`

  })

  document.addEventListener("mouseup", () => {

    isDragging = false

    document.body.style.userSelect = ""

  })

})
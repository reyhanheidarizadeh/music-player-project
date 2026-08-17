const music = document.querySelectorAll(".musics")
const playerPlayButton = document.querySelector(".player-play-btn")
const palyerBox = document.querySelector(".player-box")
const player = document.querySelector(".music-player")
const playerName = document.querySelector(".player-name")
const progressBar = document.querySelector(".progress-bar")
const currentTimeElement = document.querySelector(".current-time")
const durationElement = document.querySelector(".duration")
const handleTime = document.querySelector(".handle-time")
const nextButton = document.querySelector(".next-btn")
const previousButton = document.querySelector(".previous-btn")
const handleButton = document.querySelector(".handle-button")
const currentVolume = document.querySelector(".volume")
const muteButton = document.querySelector(".mute-btn")
let currentAudio = null
let currentMusic = null
let currentButton = null
const handlePlayerClick = () => {
    if(currentAudio.paused){
        currentAudio.play()
        playerPlayButton.textContent = "⏸"
        currentButton.textContent = "⏸"
    }else{
        currentAudio.pause()
        playerPlayButton.textContent = "▶"
        currentButton.textContent = "▶"
    }
}
const formatTime = (time) => {
    const minutes = Math.floor(time / 60)
    const seconds = Math.floor(time % 60)
    const formattedSeconds = seconds
        .toString()
        .padStart(2, "0")
        return `${minutes}:${formattedSeconds}`
}
const progressBarFunction = () => {
    if(!currentAudio.duration) return
    const progress = (currentAudio.currentTime / currentAudio.duration) * 100
    progressBar.value = progress
    currentTimeElement.textContent = formatTime(currentAudio.currentTime)
}
const clickOnProgressBar = () => {
    if (!currentAudio) return
    const time = (progressBar.value / 100 ) * currentAudio.duration
    currentAudio.currentTime = time
}
const nextButtonFunction = () => {
    if(!currentMusic) return
    const currentIndex = Array.from(music).indexOf(currentMusic)
    if(currentIndex === music.length - 1) return
    music[currentIndex + 1].click()
}
const previousButtonFunction = () => {
    if(!currentMusic) return
    const currentIndex = Array.from(music).indexOf(currentMusic)
    if(currentIndex <= 0) return
    music[currentIndex - 1].click()
}
const volumeFunction = () => {
    if(!currentAudio)return
    currentAudio.volume = currentVolume.value
}
const muteButtonFunction = () => {
    if(!currentAudio) return
    currentAudio.muted = !currentAudio.muted
    if(currentAudio.muted){
        muteButton.textContent = "🔇"
    }else{
        muteButton.textContent = "🔊"
    }
}
const handleMusicClick = (music) => {
    const clickOnMusic = () => {
        const button = music.querySelector(".play-btn")
        const musicName = music.querySelector(".names-music")
        playerName.textContent = musicName.textContent
        if(currentMusic === music){
            if(currentAudio.paused){
                currentAudio.play()
                currentButton.textContent = "⏸"
            }else{
                currentAudio.pause()
                currentButton.textContent = "▶"
            }
        return
        }
        if(currentAudio){
            currentAudio.pause()
            currentButton.textContent = "▶"
        }
        palyerBox.classList.add("active")
        const src = music.dataset.src
        const audio = new Audio(src)
        audio.addEventListener("loadedmetadata", () => {
            durationElement.textContent =formatTime(audio.duration)
        })
        audio.addEventListener("timeupdate",progressBarFunction)
        audio.play()
        button.textContent = "⏸"
        currentAudio = audio
        currentMusic = music
        currentButton = button
        audio.addEventListener("ended", () => {
            currentButton.textContent = "▶"
            playerPlayButton.textContent = "▶"
})
}
    music.addEventListener("click", clickOnMusic);
}
music.forEach(handleMusicClick)
playerPlayButton.addEventListener("click",handlePlayerClick)
nextButton.addEventListener("click",nextButtonFunction)
previousButton.addEventListener("click",previousButtonFunction)
currentVolume.addEventListener("input",volumeFunction)
muteButton.addEventListener("click",muteButtonFunction)
progressBar.addEventListener("input",clickOnProgressBar)

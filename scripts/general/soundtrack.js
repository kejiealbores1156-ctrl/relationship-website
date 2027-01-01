export function audioTrack() {
    const musicBtn = document.querySelector('.js-music-btn')
    const musicIcon = document.querySelector('.js-music-icon')
    const bestPartSong = document.querySelector('.js-best-part')

    let isPlaying = false;
    musicBtn.addEventListener('click', () => {
        if (isPlaying === false) {
            musicIcon.classList.toggle('music-icon-on')
            bestPartSong.play()
            isPlaying = true
        } else {
            musicIcon.classList.toggle('music-icon-on')
            bestPartSong.pause()
            isPlaying = false
        }
    }) 
}

import { audioTrack } from "./general/soundtrack.js";

audioTrack()
const completionHTML = document.querySelector('.js-completion')
const percent = localStorage.getItem('scorePercent') || 'Not yet attempted'
const percentClass = localStorage.getItem('scoreClass')
console.log(percent)
let html = `
    <span class="${percentClass}">${percent}</span>
`
completionHTML.innerHTML = html
    

console.log(completionHTML)
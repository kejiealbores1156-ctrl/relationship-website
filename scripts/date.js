import {audioTrack} from "./general/soundtrack.js"
import { toPng } from 'https://cdn.jsdelivr.net/npm/html-to-image@1.11.13/+esm';
audioTrack()

const textArea = document.querySelector('#specialRequests')

textArea.addEventListener('input', () => {
    textArea.style.height = 'auto';
    textArea.style.height = `${textArea.scrollHeight}px`
})
const selectElements = document.querySelectorAll('.js-select');


selectElements.forEach((select) => {
    const {selectId} = select.dataset;
    const input = document.querySelector(`.js-${selectId}`)
    select.addEventListener('change', () => {
        if (select.value === 'other') {
            input.hidden = !input.hidden
        } else {
            input.hidden = true
        }
    })
})

const generateBtn = document.querySelector('.js-gen-btn')
const previewPopup = document.querySelector('.js-preview-dialog')
let occasionSelect = document.querySelector('.js-sel-occassion')
let typeSelect = document.querySelector('.js-sel-type')
let locationSelect = document.querySelector('.js-sel-location')
let foodSelect = document.querySelector('.js-sel-food')
const dateInput = document.querySelector('.js-date-input')

const fromInput = document.querySelector('.js-from-input')
const toInput = document.querySelector('.js-to-input')
const descInput = document.querySelector('.js-desc-input')
const previewSection = document.querySelector('.js-preview-section')
const closeIcon = document.querySelector('.js-close-icon')

generateBtn.addEventListener('click', () => {
    const date = new Date(dateInput.value)
    const formattedDate = date.toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric'
    })
    const fromTime = new Date(`${dateInput.value}T${fromInput.value}`)
    const formattedFrom = fromTime.toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
    })
    const toTime = new Date(`${dateInput.value}T${toInput.value}`)
    const formattedTo = fromTime.toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
    })
    previewSection.innerHTML = `
        <div class="title-part">
            <div class="glow-wrap">
              <div class="double-heart-icon"></div>
            </div>

            <p class="title-main">Little Adventure</p>
          </div>
          <div class="details-part">
            <div class="details-left">
              <div class="details-container">
                <div class="glow-wrap">
                  <div class="twin-heart-icon calendar-heart"></div>
                </div>
                <div class="text-details">
                  <p class="detail-title">Occassion</p>
                  <p class="detail-value">${occasionSelect.options[occasionSelect.selectedIndex].textContent}</p>
                </div>
              </div>
              <div class="details-container">
                <div class="glow-wrap">
                  <div class="scan-heart-icon"></div>
                </div>
                <div class="text-details">
                  <p class="detail-title">Date Classification</p>
                  <p class="detail-value">${typeSelect.options[typeSelect.selectedIndex].textContent}</p>
                </div>
              </div>
              <div class="details-container">
                <div class="glow-wrap">
                  <div class="utensil-icon"></div>
                </div>
                <div class="text-details">
                  <p class="detail-title">Foods to bring</p>
                  <p class="detail-value">${foodSelect.options[foodSelect.selectedIndex].textContent}</p>
                </div>
              </div>
            </div>
            <div class="details-right">
              <div class="details-container">
                <div class="glow-wrap">
                  <div class="location-icon"></div>
                </div>
                <div class="text-details">
                  <p class="detail-title">Date Venue</p>
                  <p class="detail-value">${locationSelect.options[locationSelect.selectedIndex].textContent}</p>
                </div>
              </div>
              <div class="details-container">
                <div class="glow-wrap">
                  <div class="calendar-icon"></div>
                </div>
                <div class="text-details">
                  <p class="detail-title">When</p>
                  <p class="detail-value">${formattedDate}</p>
                </div>
              </div>
              <div class="details-container">
                <div class="glow-wrap">
                  <div class="clock-icon"></div>
                </div>
                <div class="text-details">
                  <p class="detail-title">Schedule Time</p>
                  <p class="detail-value">${formattedFrom} - ${formattedTo}</p>
                </div>
              </div>
            </div>
          </div>
          <div class="description-part">
            <div class="details-container">
              <div class="glow-wrap">
                <div class="message-heart-icon"></div>
              </div>
              <p class="detail-title description-header">
                Description/Special Requests
              </p>
            </div>

            <div class="text-details description-container">
              <p class="detail-value description">
                ${descInput.value}
              </p>
            </div>
          </div>
          <div class="footer-part">
            <div class="glow-wrap">
              <div class="scribble-heart-icon"></div>
            </div>
            <div class="footer-details">
              <p class="footer-main">Just you and me^^</p>
              <p class="footer-sub">TOWARDS OUR NEXT ADVENTURE</p>
            </div>
            <div class="glow-wrap">
              <div class="scribble-heart-icon"></div>
            </div>
          </div>
    `
    previewPopup.showModal()
    
})
closeIcon.addEventListener('click', () => {
    previewPopup.close()
})
const downloadBtn = document.querySelector('.js-download')

downloadBtn.addEventListener('click', async () => {
    const dateCard = document.querySelector('.js-preview-section')
    const imageUrl = await toPng(dateCard, {
        pixelRatio: 10,
        backgroundColor: '#16243b'
    })
    const downloadLink = document.createElement('a')
    downloadLink.download = 'Our Little Adventure.png'
    downloadLink.href = imageUrl
    downloadLink.click()
})
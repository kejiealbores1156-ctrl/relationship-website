import { audioTrack } from "./general/soundtrack.js";
audioTrack()


const mainHTML = document.querySelector('main')
const polaroidList = JSON.parse(localStorage.getItem('polaroidList')) || []
const inputPopup = document.querySelector('.js-input-dialog') 
function generateHTML() {
    let html = '';
    polaroidList.forEach((polaroid) => {
        html += `
        <div class="image-polaroid">
            <div class="picture-container">
                <img src="${polaroid.image}">
            </div>
            <div class="picture-details">
                <p class="picture-title">${polaroid.title}</p>
                <span class="picture-date">${polaroid.date}</span>
            </div>
        </div>
        `
    })
    html += `
        <div class="image-polaroid js-add-polaroid">
            <div class="add-container">
                <div class="glow-wrap">
                    <div class="add-icon"></div>
                </div>
                
            </div>
            <p class="add-title">Add Photo</p>
        </div>
    `
    
    mainHTML.innerHTML = html
    const addContainer = document.querySelector('.js-add-polaroid')
    addContainer.addEventListener('click', () => {
    inputPopup.showModal()
    inputPopup.focus()
})
}
const titleInput = document.querySelector('.js-title-input')
const imageInput = document.querySelector('.js-image-input')
const dateInput = document.querySelector('.js-date-input')
const imagePreview = document.querySelector('.js-preview-container')
let imageURL;

function addPolaroid() {
    const dateValue = dateInput.value
    const [year, month, day] = dateValue.split('-');
    const formattedDate = `${month}/${day}/${year.slice(-2)}`
    polaroidList.push({
        image: imageURL,
        title: titleInput.value,
        date: formattedDate,
    })
    
    localStorage.setItem('polaroidList', JSON.stringify(polaroidList))
    generateHTML()
}

generateHTML()


const closeIcon = document.querySelector('.js-close-icon')


closeIcon.addEventListener('click', () => {
    inputPopup.close()
})

imageInput.addEventListener('change', () => {
    const imageFile = imageInput.files[0];
    const reader = new FileReader()
reader.addEventListener('load', () => {
    imageURL = reader.result
    console.log(imageURL)
    imagePreview.innerHTML = `
        <img src="${imageURL}" class="image-preview">
        `
})
    reader.readAsDataURL(imageFile)
    
})
const submitBtn = document.querySelector('.js-submit-btn')

submitBtn.addEventListener('click', () => {
    addPolaroid()
    inputPopup.close()
    imagePreview.innerHTML = `
        <div class="no-image-preview">
            <div class="glow-wrap preview-image-container">
              <div class="image-icon"></div>
            </div>
            <p class="preview-title">Your Photo</p>
          </div>
    `
    titleInput.value = '';
    dateInput.value = ''
})

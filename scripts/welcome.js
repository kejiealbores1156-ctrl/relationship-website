import { audioTrack } from "./general/soundtrack.js";
audioTrack()
const mainHTML = document.querySelector('main')
let generatedHTML = '';
const sectionDetails = [{
    sectionIcon: "image-icon",
    sectionTitle: "Our Memories",
    sectionDesc: "Take a look back into our story",
    DescIcon: "memory-icon",
    options: [{
        optionLogo: "images/gallery-logo.png",
        optionTitle: "Dates Gallery",
        optionDesc: "A collection of our adventures",
        optionLink: "gallery.html"
    },
    {
        optionLogo: "images/letter-logo.png",
        optionTitle: "Monthsary Letters",
        optionDesc: "Letters marking every month we've shared",
        optionLink: "letters.html"
    }]
},
{
    sectionIcon: "game-icon",
    sectionTitle: "Our Interactive Corner",
    sectionDesc: "Have fun with some activities",
    DescIcon: "party-icon",
    options: [{
        optionLogo: "images/quiz-logo.png",
        optionTitle: "Relationship Quiz",
        optionDesc: "Test how much we know each other",
        optionLink: "quiz.html"
    },
    {
        optionLogo: "images/message-logo.png",
        optionTitle: "Random Message",
        optionDesc: "Words I'd like to say to you",
        optionLink: "message.html"
    }]
},
{
    sectionIcon: "calendar-heart-icon",
    sectionTitle: "The Journey Tracker",
    sectionDesc: "See how far we've come together",
    DescIcon: "scan-heart-icon",
    options: [{
        optionLogo: "images/countdown-logo.png",
        optionTitle: "Our Timeline",
        optionDesc: "The time we've spent together",
        optionLink: "timeline.html"
    },
    {
        optionLogo: "images/date-logo.png",
        optionTitle: "Plan a Date",
        optionDesc: "Schedule our future adventures",
        optionLink: "date.html"
    }]
}]

function generateHTML() {
    let html = '';
    sectionDetails.forEach((section) => {
        let optionHTML = '';
        const optionList = section.options
        optionList.forEach((option) => {
            optionHTML += `
                <div class="date-gallery-option">
                <div class="gallery-details">
                 <div class="gallery-logo-container">
                    <img class="gallery-logo" src="${option.optionLogo}" />
                 </div>
                    <p class="option-title">${option.optionTitle}</p>
                    <p class="option-details">${option.optionDesc}</p>
                    </div>
                    <a href="${option.optionLink}">
                    <button class="proceed-btn">
                    <span>Explore</span>
                    <div class="arrow-icon"></div>
                    </button>
                    </a>
                </div>
            `
        })
        html += `
            <section class="memories-section">
                <div class="top-part">
                <div class="left-section">
                    <div class="glow-wrap">
                    <div class="${section.sectionIcon}"></div>
                    </div>
                    <p class="section-title">${section.sectionTitle}</p>
                </div>

                <div class="right-section">
                    ${section.sectionDesc}
                    <div class="${section.DescIcon}"></div>
                </div>
                </div>
                <div class="memories-options">
                    ${optionHTML}
                </div>
            </section>
        `
    })
    generatedHTML = html
}
generateHTML()
mainHTML.innerHTML = generatedHTML


import {audioTrack} from "./general/soundtrack.js"
audioTrack()
const buttonList = [{
    iconClass: "sad-icon",
    title: 'Tap me when you feel sad^^',
    buttonId: 'sad'
},
{
    iconClass: "mad-icon",
    title: "Tap me when you're mad at me^^",
    buttonId: 'mad'
},
{
    iconClass: "miss-icon",
    title: 'Tap me if you really miss me^^',
    buttonId: 'miss'
},
{
    iconClass: "bored-icon",
    title: 'Tap me if you are just bored^^',
    buttonId: 'bored'
}]

const btnsContainer = document.querySelector('.js-btn-container')
function generateBtnHTML() {
    let html = '';
    buttonList.forEach((button) => {
        html += `
            <div class="button-section js-button" data-emotion-id="${button.buttonId}">
          <div class="icon-container">
            <div class="glow-wrap">
              <div class="${button.iconClass}"></div>
            </div>
          </div>
          <p class="other-btn-title">${button.title}</p>
        </div>
        `
    })
    btnsContainer.innerHTML = html
}
generateBtnHTML()

const messagesList = [{
    message: [
        'Smile like you always do babyy^^',
        "I'm here for you alwayss",
        "Mahal kitaa, always",
        "Don't be too hard on yourself babe",
        "Sending all my love to you aii^^",
        "Sending you my virtual hugss^^",
        "You are the kindest and best girl i know!!",
        "You look the prettiest when you smile^^",
        "Don't cry babyy koo",
        "Let it sink in langg luviee"
    ],
    emotion: 'sad',
    label: 'SAD',
    labelClass: 'sad-label'
},
{
    message: [
        "I'm very sorry babb",
        "Let's talk it out bab ha",
        "We'll fix this as alwayss",
        "Chat mee, treat nakoo. Isend SS langg",
        "I'm always a talk away babii",
        "Please forgive me babyy",
        "I love you so muchh, remember thatt",
        "I'll do better next time poo huhu",
        "I'm sorry, I promise I'll change poo",
        "Taraa, ice creamm treat nakoo. Send SS langg"
    ],
    emotion: 'mad',
    label: 'MAD',
    labelClass: 'mad-label'
},
{
    message: [
        'I love your smiling eyes',
        "I love your pretty smile",
        "I LOVE YOUR HEMOS ACTIONS",
        "I love holding your hands",
        "I love your warm hugs",
        "I love your presence",
        "I love playing with your hair",
        "I love your kisses",
        "I love your personality",
        "I love your voice",
        "I love how kind you are",
        "I love how soft you are",
        "I love how you cry (SO CUTEE)",
        "I love looking at you",
        "I just love everything about youu",
        "I love how you talk",
        "I love how caring you are",
        "I love your laughter",
        "I love your chalant side",
        "I love your nonchalant side",
        "I love your sipats",
        "I love your how you seem like a baby",
        "I love your angry tonee"
    ],
    emotion: 'love',
    label: 'CURIOUS',
    labelClass: 'curious-label'
},
{
    message: [
        "Magkita rata puhonn",
        "Just call me babyy^^",
        "Naghulat ko perme nimoo",
        "I miss you moree babi koo",
        "I'm always one call away babee",
        "Dali rani ang orass",
        "Let's cuddle lots pagkita natoo",
        "Just enjoy the present and time will pass",
        "Just chat me poo",
        "Let's look forward to meeting each otherr"
    ],
    emotion: 'miss',
    label: 'MISSING ME',
    labelClass: 'miss-label'
},
{
    message: [
        "Remember nakaigit koo",
        "I love youu",
        "Call or talk to meee",
        "Bayot ko",
        "Hinumdomi ratung natumba ko unya gikataw an rako nimo HAHAHAH",
        "Unsay tawag sa unggoy nga kabalo mocode? Ako",
        "Nganong dili kamove on si math? Kay perme gipangita si x",
        "Waka kabalo opaw na diay ko ron",
        "Kung ikaw singer, ako sig kapiyok. Opposites attract talaguhh",
        "Buang jud ko. Buang sa imo, bebe"
    ],
    emotion: 'bored',
    label: 'BORED',
    labelClass: 'bored-label'
}]
const messagePopup = document.querySelector('.js-dialog')
function generatePopupHTML(object, messageArray, randomIndex) {
    let html = '';
    html = `
        <div class="dialog-header">
          <div class="glow-wrap">
            <div class="msg-icon"></div>
          </div>
          <p class="header-title">Is my baby <span class="${object.labelClass}">${object.label}</span>??</p>
          <div class="close-icon js-close-icon"></div>
        </div>
        <div class="dialog-main">
          <p class="pre-message">I just wanna say that...</p>
          <p class="main-message">"${messageArray[randomIndex]}"</p>
        </div>
    `
    messagePopup.innerHTML = html
    const closeIcon = document.querySelector('.js-close-icon')
    closeIcon.addEventListener('click', () => {
    messagePopup.close()
})
}
function generateRandomMessage(emotionId) {
    messagesList.forEach((object) => {
        if (object.emotion === emotionId) {
            const messageArray = object.message
            const randomIndex = Math.floor(
                Math.random()*messageArray.length
            )
            generatePopupHTML(object, messageArray, randomIndex)
        }

    })
}
const emotionBtns = document.querySelectorAll('.js-button')

emotionBtns.forEach((button) => {
    button.addEventListener('click', () => {
        const {emotionId} = button.dataset
        generateRandomMessage(emotionId)
        messagePopup.showModal()
    })
})

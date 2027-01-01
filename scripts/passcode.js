let passcode = '';
const inputBox = document.querySelectorAll('.input-box')
const numBtns = document.querySelectorAll('.num-btn')
const deleteBtn = document.querySelector('.delete-btn')
const enterBtn = document.querySelector('.enter-btn')
const popup = document.querySelector('.js-success-popup')
const inputContainer = document.querySelectorAll('.input-container')
const description = document.querySelector('.js-description')

function updateInput() {
    inputBox.forEach((box, index) => {
        box.textContent = passcode[index]
    })

    inputBox.forEach((box, index) => {
        const container = inputContainer[index]
        
        if (box.innerHTML) {
            container.classList.add('active-input')
        } else if (!box.innerHTML) {
            container.classList.remove('active-input')
        }
    })
}
function displayInput(className, variable) {
    variable.forEach((box) => {
        box.classList.toggle(className)
        setTimeout(() => {
            box.classList.toggle(className)
        }, 300)
    })
}
numBtns.forEach((button) => {
    button.addEventListener('click', () => {
        if (passcode.length < 4) {
        passcode += button.textContent;
        updateInput()
       
        } else {
            displayInput('error-input', inputContainer)
        }
    })
})

deleteBtn.addEventListener('click', () => {
    passcode = passcode.slice(0, -1)
    updateInput()
})

enterBtn.addEventListener('click', () => {
    if (passcode === '1912' || passcode === '1219') {
        displayInput('correct-input', inputContainer)
        description.innerHTML = `
        The number <span class="word">${Number(passcode)}</span> is the combined dates of our
        birthday, unique to us^^
        `
        setTimeout(() => {
            popup.showModal()
        }, 700)
    } else {
        displayInput('error-input', inputContainer)
        passcode = ''
        setTimeout(() => {
            displayInput('disappear-input', inputBox)
            updateInput()
        }, 300)
    }
})
const popup = document.querySelector('.decline-popup')
const noBtn = document.querySelector('.js-no-btn')

noBtn.addEventListener('click', () => {
    popup.showModal();
})

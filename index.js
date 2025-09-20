import './index.css';

const button = document.querySelector('.cookie-consent__button');
const cookiesContainer = document.querySelector('.cookie-consent');

const handlerButtonClick = () => {
    localStorage.setItem('isButtonClicked', 'true');
    cookiesContainer.classList.add('hide')
}

const handlerContentLoaded = () => {
    const isButtonClicked = localStorage.getItem('isButtonClicked') === 'true';
    if (isButtonClicked) {
        cookiesContainer.classList.add('hide')
    }
}

button.addEventListener('click', handlerButtonClick)

document.addEventListener('DOMContentLoaded', handlerContentLoaded)
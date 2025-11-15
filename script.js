const openModalBtn = document.querySelector('.openModal');
const modalBackGround = document.querySelector('.modal-background');
const closeIcon = document.querySelector('.close-icon');
const closeBtn = document.querySelector('.close');


openModalBtn.addEventListener('click', () => {
    modalBackGround.style.display = 'block';
})

function displayNone() {
     modalBackGround.style.display = 'none';
}

// modalBackGround.addEventListener('click', displayNone); //we can do this but doing this same work using window would be good

window.addEventListener('click', (e) => {
    if(e.target === modalBackGround ) displayNone();
})

closeIcon.addEventListener('click', displayNone);
closeBtn.addEventListener('click', displayNone)
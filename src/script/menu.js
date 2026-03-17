const hamburger = document.getElementById('hamburger');
const menu = document.querySelector('.menu');
const actions = document.querySelector('.actions');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    menu.classList.toggle('active');
    actions.classList.toggle('active');
});

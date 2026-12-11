const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');

menuButton.addEventListener('click',() =>{
    const isOpen = nav.classList.toggle('open');

    menuButton.setAttribute(
        'aria-expanded',
        String(isOpen)
    );

    menuButton.innerHTML=isOpen
    ?'<i data-lucide= "x"></i>'
    :'<i data-lucide= "menu"></i>';

    if(window.lucide){
        lucide.createIcons();
    }
});

document.querySelectorAll('.nav-links a').forEach(link =>{
    link.addEventListener('click',() =>{
        nav.classList.remove('open');
        menuButton.setAttribute(
            'aria-expanded',
            'false'
        );
        menuButton.innerHTML =
        '<i data-lucide="menu"></i>';
        if(window.lucide){
            lucide.createIcons();
        }
    });
});

document.getElementById('year').textContent =
new Date().getFullYear();

if(window.lucide){
    lucide.createIcons();
}
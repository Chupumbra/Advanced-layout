window.addEventListener('DOMContentLoaded', () => {
    initSectionNav('section2');
    let active = -1
    active = subSection.findIndex(subSection => {
        let elY = subSection.getBoundingClientRect().y; // занчение координаты y подраздела
        let elHeight = subSectiob=n.getBoundingClientRect().height; // высота подраздела

        if (elY <= navHeight && elY + elHeight > navHeight) {
            return True
        }
    })

    links.forEach(link => {
        link.classList.remove('active');
    })
    if (active >= 0) {
        links[active].classList.add('active');
    }
})

function initSectionNav(sectionId) {
    let section = document.getElementById(sectionId);
    let nav = section.querySelector('.subnav')
    let links = [...nav.querySelector('a')]
    let subSections = links.map(link => section.querySelector(
        link.getAttribute('href'))
    )

    let navHeight = nav.getBoundingClientRect().height

    links.forEach((link, index) => {
        link.addEventListener('click', (event) => {
            event.preventDefault()

            let elY = subSections[index].getBoundingClientRect().y

            window.scrollTo({
                behavior: 'smooth', // плавное перемещение
                top: window.scrollY + elY - navHeight,
            })
        })
    })
}
// INITIALIZE SWIPER JS
var swiper = new Swiper(".mySwiper", {
      pagination: {
        el: ".swiper-pagination",
        clickable: true
      },
      slidesPerView: 1,
      spaceBetween: 50,
      breakpoints: {
        599: {
            slidesPerView: 3
        }
      }
    });





    // INITIALIZE ANIMATE ON SCROLL
    AOS.init();



    
    
//================= BOOKS TOGGLE
const booksButton = document.querySelectorAll('.books__button button')
const booksTableBody = document.querySelector('.books tbody')

const removeActiveClassFromButtons = () => {
    booksButton.forEach(button => {
        button.classList.remove('active')
    });
}

booksButton.forEach(button => {
    button.addEventListener('click', () => {
        removeActiveClassFromButtons()
        if(button.classList.contains('leadership')) {
            button.classList.add('active')
            booksTableBody.innerHTML = `
                    <tr>
                    <td>Mystery in God's Leading</td>
                    <td>English</td>
                    <td>10</td>
                    </tr>
                    <tr>
                    <td>Leading With Grace</td>
                    <td>English</td>
                    <td>10</td>
                    </tr>
                    <tr>
                    <td>Family Foundations: Buidling a Strong Home</td>
                    <td>English</td>
                    <td>10</td>
                    </tr>
                    <tr>
                    <td>From Struggle to triumph</td>
                    <td>English</td>
                    <td>10</td>
                    </tr>`
        } else if(button.classList.contains('finances')) {
            button.classList.add('active')
            booksTableBody.innerHTML = `<tr>
                    <td>Mystery in God's Leading</td>
                    <td>English</td>
                    <td>10</td>
                    </tr>
                    <tr>
                    <td>From Struggle to triumph</td>
                    <td>English</td>
                    <td>10</td>
                    </tr>
                    <tr>
                    <td>Creating Wealth : A biblical Perspective</td>
                    <td>English</td>
                    <td>10</td>
                    </tr>`         
        } else if(button.classList.contains('Others')) {
            button.classList.add('active')
            booksTableBody.innerHTML = `
                    <tr>
                    <td>Finding Your Purpose in Ministry</td>
                    <td>English</td>
                    <td>10</td>
                    </tr>
                    <tr>
                    <td>Love in Action</td>
                    <td>English</td>
                    <td>10</td>
                    </tr>
                    <tr>
                    <td>Ministry in The Modern World</td>
                    <td>English</td>
                    <td>10</td>
                    </tr>`
        }
    })
});
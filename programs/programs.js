const programsMenu = document.querySelectorAll('.program')
const programDetail = document.querySelector('.programDetail')

const removeActiveClass = () => {
    programsMenu.forEach(button => {
        button.classList.remove('active')
    });
}

programsMenu.forEach(program => {
    program.addEventListener('click', () => {
        removeActiveClass()
        if(program.classList.contains('express')) {
            program.classList.add('active')
            programDetail.innerHTML = `
            <div class="container programDetail__container">
            <div class="programDetail__left">
                <h2>Sunday Services</h2>
                <p>Our Sunday Services are designed to uplift and inspire you. Join us every Sunday from 8 am to 11 am for a transformative experience.</p> 
                <div class="div programDetail__images">
                    <div><img src="../assets/DBC_Mum Ayoola_Kneeling.jpg" alt=""></div>
                    <div><img src="../assets/DBC_pst Mrs Taiwo.jpg" alt=""></div>
                </div>
                <h4>Included in weekday Streams</h4>
                <p>lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                <article>
                    <h5>Theory Lessons</h5>
                    <p>lorem ipsum dolor sit amet, consectetur adipiscing elit.lorem20</p>
                </article>
                <article>
                    <h5>Practical Lessons</h5>
                    <p>lorem ipsum dolor sit amet, consectetur adipiscing elit.lorem20</p>
                </article>
                <h4>Included in weekend Streams</h4>
                <p>lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                <article>
                    <h5>Theory Lessons</h5>
                    <p>lorem ipsum dolor sit amet, consectetur adipiscing elit.lorem20</p>
                </article>
                <article>
                    <h5>Practical Lessons</h5>
                    <p>lorem ipsum dolor sit amet, consectetur adipiscing elit.lorem20</p>
                </article>
                <a href="../contact/contact.html" class="btn primary">Join Us Today!</a>
            </div>

            <div class="programDetail__right">
                <article>
                    <h4>Regular Without License</h4>
                    <div>
                        <h2>$1,990</h2>
                        <p>For non students</p>
                    </div>
                    <div>
                        <h2>$1,846</h2>
                        <p>For students</p>
                    </div>
                </article>
                <article>
                    <h4>Regular With Standard License</h4>
                    <div>
                        <h2>$2,650</h2>
                        <p>For non students</p>
                    </div>
                    <div>
                        <h2>$2,500</h2>
                        <p>For students</p>
                    </div>
                </article>
                <article>
                    <h4>Regular With Premium License</h4>
                    <div>
                        <h2>$2,900</h2>
                        <p>For non students</p>
                    </div>
                    <div>
                        <h2>$2,756</h2>
                        <p>For students</p>
                    </div>
                    <p>License will be ready 2 weeks after completion</p>
                </article>
                </div>
            </div>
            `
        } else if(program.classList.contains('polishing')) {
            program.classList.add('active')
            programDetail.innerHTML = `
            <div class="container programDetail__container">
            <div class="programDetail__left">
                <h2>Sunday Services</h2>
                <p>Our Sunday Services are designed to uplift and inspire you. Join us every Sunday from 8 am to 11 am for a transformative experience.</p> 
                <div class="div programDetail__images">
                    <div><img src="../assets/DBC_Mum Ayoola_Kneeling.jpg" alt=""></div>
                    <div><img src="../assets/DBC_pst Mrs Taiwo.jpg" alt=""></div>
                </div>
                <h4>Included in weekday Streams</h4>
                <p>lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                <article>
                    <h5>Theory Lessons</h5>
                    <p>lorem ipsum dolor sit amet, consectetur adipiscing elit.lorem20</p>
                </article>
                <article>
                    <h5>Practical Lessons</h5>
                    <p>lorem ipsum dolor sit amet, consectetur adipiscing elit.lorem20</p>
                </article>
                <h4>Included in weekend Streams</h4>
                <p>lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                <article>
                    <h5>Theory Lessons</h5>
                    <p>lorem ipsum dolor sit amet, consectetur adipiscing elit.lorem20</p>
                </article>
                <article>
                    <h5>Practical Lessons</h5>
                    <p>lorem ipsum dolor sit amet, consectetur adipiscing elit.lorem20</p>
                </article>
                <a href="../contact/contact.html" class="btn primary">Join Us Today!</a>
            </div>

            <div class="programDetail__right">
                <article>
                    <h4>Regular Without License</h4>
                    <div>
                        <h2>$1,990</h2>
                        <p>For non students</p>
                    </div>
                    <div>
                        <h2>$1,846</h2>
                        <p>For students</p>
                    </div>
                </article>
                <article>
                    <h4>Regular With Standard License</h4>
                    <div>
                        <h2>$2,650</h2>
                        <p>For non students</p>
                    </div>
                    <div>
                        <h2>$2,500</h2>
                        <p>For students</p>
                    </div>
                </article>
                <article>
                    <h4>Regular With Premium License</h4>
                    <div>
                        <h2>$2,900</h2>
                        <p>For non students</p>
                    </div>
                    <div>
                        <h2>$2,756</h2>
                        <p>For students</p>
                    </div>
                    <p>License will be ready 2 weeks after completion</p>
                </article>
                </div>
            </div>
            `         
        } else if(program.classList.contains('license')) {
            program.classList.add('active')
            programDetail.innerHTML = `
            <div class="container programDetail__container">
            <div class="programDetail__left">
                <h2>Sunday Services</h2>
                <p>Our Sunday Services are designed to uplift and inspire you. Join us every Sunday from 8 am to 11 am for a transformative experience.</p> 
                <div class="div programDetail__images">
                    <div><img src="../assets/DBC_Mum Ayoola_Kneeling.jpg" alt=""></div>
                    <div><img src="../assets/DBC_pst Mrs Taiwo.jpg" alt=""></div>
                </div>
                <h4>Included in weekday Streams</h4>
                <p>lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                <article>
                    <h5>Theory Lessons</h5>
                    <p>lorem ipsum dolor sit amet, consectetur adipiscing elit.lorem20</p>
                </article>
                <article>
                    <h5>Practical Lessons</h5>
                    <p>lorem ipsum dolor sit amet, consectetur adipiscing elit.lorem20</p>
                </article>
                <h4>Included in weekend Streams</h4>
                <p>lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                <article>
                    <h5>Theory Lessons</h5>
                    <p>lorem ipsum dolor sit amet, consectetur adipiscing elit.lorem20</p>
                </article>
                <article>
                    <h5>Practical Lessons</h5>
                    <p>lorem ipsum dolor sit amet, consectetur adipiscing elit.lorem20</p>
                </article>
                <a href="../contact/contact.html" class="btn primary">Join Us Today!</a>
            </div>

            <div class="programDetail__right">
                <article>
                    <h4>Regular Without License</h4>
                    <div>
                        <h2>$1,990</h2>
                        <p>For non students</p>
                    </div>
                    <div>
                        <h2>$1,846</h2>
                        <p>For students</p>
                    </div>
                </article>
                <article>
                    <h4>Regular With Standard License</h4>
                    <div>
                        <h2>$2,650</h2>
                        <p>For non students</p>
                    </div>
                    <div>
                        <h2>$2,500</h2>
                        <p>For students</p>
                    </div>
                </article>
                <article>
                    <h4>Regular With Premium License</h4>
                    <div>
                        <h2>$2,900</h2>
                        <p>For non students</p>
                    </div>
                    <div>
                        <h2>$2,756</h2>
                        <p>For students</p>
                    </div>
                    <p>License will be ready 2 weeks after completion</p>
                </article>
                </div>
            </div>
            `
        } else if(program.classList.contains('regular')) {
            program.classList.add('active')
            programDetail.innerHTML = `
            <div class="container programDetail__container">
            <div class="programDetail__left">
                <h2>Sunday Services</h2>
                <p>Our Sunday Services are designed to uplift and inspire you. Join us every Sunday from 8 am to 11 am for a transformative experience.</p> 
                <div class="div programDetail__images">
                    <div><img src="../assets/DBC_Mum Ayoola_Kneeling.jpg" alt=""></div>
                    <div><img src="../assets/DBC_pst Mrs Taiwo.jpg" alt=""></div>
                </div>
                <h4>Included in weekday Streams</h4>
                <p>lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                <article>
                    <h5>Theory Lessons</h5>
                    <p>lorem ipsum dolor sit amet, consectetur adipiscing elit.lorem20</p>
                </article>
                <article>
                    <h5>Practical Lessons</h5>
                    <p>lorem ipsum dolor sit amet, consectetur adipiscing elit.lorem20</p>
                </article>
                <h4>Included in weekend Streams</h4>
                <p>lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                <article>
                    <h5>Theory Lessons</h5>
                    <p>lorem ipsum dolor sit amet, consectetur adipiscing elit.lorem20</p>
                </article>
                <article>
                    <h5>Practical Lessons</h5>
                    <p>lorem ipsum dolor sit amet, consectetur adipiscing elit.lorem20</p>
                </article>
                <a href="../contact/contact.html" class="btn primary">Join Us Today!</a>
            </div>

            <div class="programDetail__right">
                <article>
                    <h4>Regular Without License</h4>
                    <div>
                        <h2>$1,990</h2>
                        <p>For non students</p>
                    </div>
                    <div>
                        <h2>$1,846</h2>
                        <p>For students</p>
                    </div>
                </article>
                <article>
                    <h4>Regular With Standard License</h4>
                    <div>
                        <h2>$2,650</h2>
                        <p>For non students</p>
                    </div>
                    <div>
                        <h2>$2,500</h2>
                        <p>For students</p>
                    </div>
                </article>
                <article>
                    <h4>Regular With Premium License</h4>
                    <div>
                        <h2>$2,900</h2>
                        <p>For non students</p>
                    </div>
                    <div>
                        <h2>$2,756</h2>
                        <p>For students</p>
                    </div>
                    <p>License will be ready 2 weeks after completion</p>
                </article>
                </div>
            </div>
            `
        }
    })
});
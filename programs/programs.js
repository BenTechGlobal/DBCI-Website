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
                <h2>Bible Study</h2>
                <p>Connect with us on Wednesdays for a transformative study of the scriptures! It holds across all DBCI parishes, from 5:30 pm - 7:00 pm ( WAT GMT+1 ).</p> 
                <div class="div programDetail__images">
                    <div><img src="../assets/5faba1.jpg" alt=""></div>
                    <div><img src="../assets/3533a.jpg" alt=""></div>
                </div>
                <h4>Included in weekday Streams</h4>
                <p>Join us for weekday streams! Dive Deeper into God’s word with our weekly Bible Study , and daily online prayer sessions.</p>
                <article>
                    <h5>Bible Study</h5>
                    <p>Connect with us on Wednesdays for a transformative study of the scriptures! It holds across all DBCI parishes, from 5:30 pm - 7:00 pm ( WAT GMT+1 ).</p>
                </article>
                <article>
                    <h5>Daily Prayer</h5>
                    <p>Join us for one hour of prayer, daily, as we seek God’s presence and intervention. Connect with us every day from 9:00 pm - 10:00 pm ( WAT GMT+1 ).</p>
                </article>
                <h4>Included in weekend Streams</h4>
                <p>Stay tuned , for our weekend programs, which  includes the daily one-hour online prayer.</p>
                <article>
                    <h5>Sunday School Preview</h5>
                    <p>One-hour preview of the Sunday school lesson, with prayers, and planning for an impactful teaching experience.</p>
                </article>
                <article>
                    <h5>Daily Prayer</h5>
                    <p>Join us for one hour of prayer, daily, as we seek God’s presence and intervention. Connect with us every day from 9:00 pm - 10:00 pm ( WAT GMT+1 ).</p>
                </article>
                <a href="../contact/contact.html" class="btn primary">Join Us Today!</a>
            </div>

            <div class="programDetail__right">
                <article>
                    <h4>Sundays (at headquarters)</h4>
                    <div>
                        <h2>8 - 11:30 am</h2>
                        <p>WAT GMT+1</p>
                    </div>
                    <div>
                        <h2>Live</h2>
                        <p>Facebook,Youtube</p>
                    </div>
                </article>
                <article>
                    <h4>Wednesday</h4>
                    <div>
                        <h2>5:30 - 7 pm</h2>
                        <p>WAT GMT +1</p>
                    </div>
                    <div>
                        <h2>Live</h2>
                        <p>YouTube, Facebook</p>
                    </div>
                </article>
                <article>
                    <h4>Sundays (at Other parishes) </h4>
                    <div>
                        <h2>8 - 10 am</h2>
                        <br>Worker’s Meeting (8 - 9 am)</br>Sunday School (9 - 10am)</p>
                    </div>
                    <div>
                        <h2>10- 12 pm</h2>
                        <p>Main Service</p>
                    </div>
                    <p>Our Sunday Services promises to uplift and inspire you. Join us every Sunday</p>
                </article>
            </div>
        </div>
            `
        } else if(program.classList.contains('polishing')) {
            program.classList.add('active')
            programDetail.innerHTML = `
<div class="container programDetail__container">
            <div class="programDetail__left">
                <h2>Conventions & Anniversaries </h2>
                <p>Connect with us during our flagship annual events , which includes the DBCI Convention ,as well as arms/department anniversaries (Dominion Men , Dominion Women , Dominion Children, Dominion Youth/Pacesetters, Dominion Senior Citizens).</p> 
                <div class="div programDetail__images">
                    <div><img src="../assets/DBC_congregation.jpg" alt=""></div>
                    <div><img src="../assets/IMG_20260313_123549.jpg" alt=""></div>
                </div>
                <h4>Included in weekday Streams</h4>
                <p>Join us for the weekday programs of our annual Convention/Anniversary.</p>
                <article>
                    <h5>Ministrations</h5>
                    <p>Anticipate the powerful ministrations, special songs, healing/miracles, drama , and more. </br> A time to rejoice, reflect ,and receive! Mark your calendars.
</p>
                </article>
                <article>
                    <h5>Seminars</h5>
                    <p>Grow in Faith and wisdom! Join our practical seminars on finances, marriage, health and more. Equip Yourself with biblical insights for a victorious life.</p>
                </article>
                <h4>Included in weekend Streams</h4>
                <p>Stay tuned , for the weekday programs of our annual Convention/Anniversary.</p>
                <article>
                    <h5>Water Baptism</h5>
                    <p>Following the Lord's command, were celebrating new life in Christ! Join us for special water baptism service, where believers declare their faith and commitment to Jesus.</p>
                </article>
                <article>
                    <h5>Ordination</h5>
                    <p>Empowered by the spirit, commissioned to service! Join us, as we ordain and commission new pastors, deacons/deaconesses to serve the Lord and His people.</p>
                </article>
                <a href="../contact/contact.html" class="btn primary">Join Us Today!</a>
            </div>

            <div class="programDetail__right">
                <article>
                    <h4>Sundays (at headquarters)</h4>
                    <div>
                        <h2>8 - 1:30 pm</h2>
                        <p>WAT GMT+1</p>
                    </div>
                    <div>
                        <h2>Live</h2>
                        <p>Facebook,Youtube</p>
                    </div>
                </article>
                <article>
                    <h4>Weekdays</h4>
                    <div>
                        <h2>5:30 - 7:45 pm</h2>
                        <p>WAT GMT +1</p>
                    </div>
                    <div>
                        <h2>Live</h2>
                        <p>YouTube, Facebook</p>
                    </div>
                </article>
                <article>
                    <h4>No Service at Other parishes</h4>
                    <div>
                        <h2>7 am</h2>
                        <br>Free Bus Arrives</br>First Come, First Serve</p>
                    </div>
                    <div>
                        <h2>2 pm</h2>
                        <p>Free bus departure immediately after closing prayer.</p>
                    </div>
                    <p>Our Services promises to uplift and inspire you. Join us regularly</p>
                </article>
            </div>
        </div>
            `         
        } else if(program.classList.contains('license')) {
            program.classList.add('active')
            programDetail.innerHTML = `
            <div class="container programDetail__container">
            <div class="programDetail__left">
                <h2>Prayers</h2>
                <p>Join us for one hour of prayer, daily, as we seek God’s presence and intervention. Connect with us every day from 9:00 pm - 10:00 pm ( WAT GMT+1 ).</p> 
                <div class="div programDetail__images">
                    <div><img src="../assets/IMG_20260323_092513.jpg" alt=""></div>
                    <div><img src="../assets/IMG_20260323_093140.jpg" alt=""></div>
                </div>
                <h4>Included in weekday Streams</h4>
                <p>Join us for weekday streams! Dive Deeper into God’s word with our weekly Bible Study , and daily online prayer sessions.</p>
                <article>
                    <h5>Bible Study</h5>
                    <p>Connect with us on Wednesdays for a transformative study of the scriptures! It holds across all DBCI parishes, from 5:30 pm - 7:00 pm ( WAT GMT+1 ).</p>
                </article>
                <article>
                    <h5>Daily Prayer</h5>
                    <p>Join us for one hour of prayer, daily, as we seek God’s presence and intervention. Connect with us every day from 9:00 pm - 10:00 pm ( WAT GMT+1).</p>
                </article>
                <h4>Included in weekend Streams</h4>
                <p>Stay tuned , for our weekend programs, which  includes the daily one-hour online prayer.</p>
                <article>
                    <h5>Sunday School Preview</h5>
                    <p>One-hour preview of the Sunday school lesson, with prayers, and planning for an impactful teaching experience.</p>
                </article>
                <article>
                    <h5>Daily Prayer</h5>
                    <p>Join us for one hour of prayer, daily, as we seek God’s presence and intervention. Connect with us every day from 9:00 pm - 10:00 pm ( WAT GMT+1 ).</p>
                </article>
                <a href="../contact/contact.html" class="btn primary">Join Us Today!</a>
            </div>

            <div class="programDetail__right">
                <article>
                    <h4>Sundays (at headquarters)</h4>
                    <div>
                        <h2>8 - 11:30 am</h2>
                        <p>WAT GMT+1</p>
                    </div>
                    <div>
                        <h2>Live</h2>
                        <p>Facebook,Youtube</p>
                    </div>
                </article>
                <article>
                    <h4>Wednesday</h4>
                    <div>
                        <h2>5:30 - 7 pm</h2>
                        <p>WAT GMT +1</p>
                    </div>
                    <div>
                        <h2>Live</h2>
                        <p>YouTube, Facebook</p>
                    </div>
                </article>
                <article>
                    <h4>Sundays (at Other parishes) </h4>
                    <div>
                        <h2>8 - 10 am</h2>
                        <br>Worker’s Meeting (8 - 9 am)</br>Sunday School (9 - 10am)</p>
                    </div>
                    <div>
                        <h2>10- 12 pm</h2>
                        <p>Main Service</p>
                    </div>
                    <p>Our Sunday Services promises to uplift and inspire you. Join us every Sunday</p>
                </article>
            </div>
        </div>
            `
        } else if(program.classList.contains('regular')) {
            program.classList.add('active')
            programDetail.innerHTML = `
            <div class="container programDetail__container">
            <div class="programDetail__left">
                <h2>Sunday Service</h2>
                <p>Our Sunday Services promises to uplift and inspire you. Join us every Sunday from 8 am - 11:30 am for a transformative experience.</p> 
                <div class="div programDetail__images">
                    <div><img src="../assets/Inkedeef.jpg" alt=""></div>
                    <div><img src="../assets/DBC_Bishop_Suit.jpg" alt=""></div>
                </div>
                <h4>Included in weekday Streams</h4>
                <p>Join us for weekday streams! Dive Deeper into God’s word with our weekly Bible Study , and daily online prayer sessions.</p>
                <article>
                    <h5>Bible Study</h5>
                    <p>Connect with us on Wednesdays for a transformative study of the scriptures! It holds across all DBCI parishes, from 5:30 pm - 7:00 pm ( WAT GMT+1 ).</p>
                </article>
                <article>
                    <h5>Daily Prayer</h5>
                    <p>Join us for one hour of prayer, daily, as we seek God’s presence and intervention. Connect with us every day from 9:00 pm - 10:00 pm ( WAT GMT+1).</p>
                </article>
                <h4>Included in weekend Streams</h4>
                <p>Stay tuned , for our weekend programs, which  includes the daily one-hour online prayer.</p>
                <article>
                    <h5>Sunday School Preview</h5>
                    <p>One-hour preview of the Sunday school lesson, with prayers, and planning for an impactful teaching experience.</p>
                </article>
                <article>
                    <h5>Daily Prayer</h5>
                    <p>Join us for one hour of prayer, daily, as we seek God’s presence and intervention. Connect with us every day from 9:00 pm - 10:00 pm ( WAT GMT+1 ).</p>
                </article>
                <a href="../contact/contact.html" class="btn primary">Join Us Today!</a>
            </div>

            <div class="programDetail__right">
                <article>
                    <h4>Sundays (at headquarters)</h4>
                    <div>
                        <h2>8 - 11:30 am</h2>
                        <p>WAT GMT+1</p>
                    </div>
                    <div>
                        <h2>Live</h2>
                        <p>Facebook,Youtube</p>
                    </div>
                </article>
                <article>
                    <h4>Wednesday</h4>
                    <div>
                        <h2>5:30 - 7 pm</h2>
                        <p>WAT GMT +1</p>
                    </div>
                    <div>
                        <h2>Live</h2>
                        <p>YouTube, Facebook</p>
                    </div>
                </article>
                <article>
                    <h4>Sundays (at Other parishes) </h4>
                    <div>
                        <h2>8 - 10 am</h2>
                        <br>Worker’s Meeting (8 - 9 am)</br>Sunday School (9 - 10am)</p>
                    </div>
                    <div>
                        <h2>10- 12 pm</h2>
                        <p>Main Service</p>
                    </div>
                    <p>Our Sunday Services promises to uplift and inspire you. Join us every Sunday</p>
                </article>
            </div>
        </div>
            `
        }
    })
});
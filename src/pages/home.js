import { menuItems } from "./menu.js"
import { renderMenu } from "./menu_data.js"
import { menu } from "./menu_page.js"
import { selectOptions } from "./select_menu2.js"
import { showCategory } from "./menu_page.js"


export function homePage() {

    let html = ''
    html = `
        <div class="container-fluid">
            <div class="container card text-center intro">
                <div class="card-header">
                    Welcome to 𝒞hef 𝒟e 𝒫artie!
                </div>
                <div class="card-body">
                    <h5 class="card-title">𝒞hef 𝒟e 𝒫artie Restaurant</h5>
                    <p class="card-text text-left">
                        At Chef de Partie, every dish is the work of a station chef who has mastered their craft. From the grill to the pastry counter, we bring together bold flavors and disciplined technique to create a dining experience that's both refined and unforgettable.
                    </p>
                    <a href="#menu-item" class="btn btn-primary">View Menu</a>
                </div>
            </div>
        
            <div class="our-story container">
                <div class="card">
                    <div class="card-header">
                        Our Story...
                    </div>
                    <div class="card-body">
                        <figure>
                        <blockquote class="blockquote">
                            <p>
                                Named after the kitchen brigade's station chefs — the backbone of every great kitchen — Chef de Partie was built on one idea: mastery comes from focus. Each dish on our menu reflects that same dedication, station by station, plate by plate.
                                Link: "Learn More About Us"
                            </p>
                        </blockquote>
                        <figcaption class="blockquote-footer">
                            Chef Jean-Paul<cite title="Source Title"> chefdepartie.net</cite>
                        </figcaption>
                        </figure>
                    </div>
                </div>
            </div>
        
            <div class="container">
                <div class="card table-card table-responsive" id="menu-item">
                    <!-- table data -->  
                </div>           
            </div>
        </div>
    
        <!-- newsletter -->
        <div class="container newsletter">
    
            <div class="container overflow-hidden text-center">
            </div>
        
            <div class="row container mx-auto footer">
                <div class="col-sm-6 mb-3 mb-sm-0">
                    <div class="card">
                        <div class="card-body">
                            <h5 class="card-title">Check available dishes</h5>
                            <p class="card-text">Join us for an evening where every detail is considered — from the first course to the last.</p>
    
                            <!-- FORM FOR CONTACT BOOKING -->
    
                            <!-- for categories -->
                             <div class="options">
                                <!-- category options -->
                            </div>
    
                            <!-- for dishes -->
                             <div class="dishes">
                                <!-- dishes options -->
                             </div>
    
                            <!-- submit button -->
                            <button class="btn btn-primary" id="booking">Book Now</button>
                        </div>
                    </div>
                </div>
    
                <div class="col-sm-6">
                    <div class="card">
                        <div class="card-body">
                            <h5 class="card-title">Hours & Location</h5>
                            <ul class="list-group list-group-flush">
                            <li class="list-group-item">Mon–Thu: 5:00 PM – 10:00 PM</li>
                            <li class="list-group-item">Fri–Sat: 5:00 PM – 11:00 PM</li>
                            <li class="list-group-item">Sun: Closed</li>
                            </ul>                    
                        </div>
                        <address class="modern-address">
                            <strong class="brand-name">Chef De Partie</strong>
                            <span class="address-line">123 Culinary Lane,</span>
                            <span class="address-line">Downtown District</span>
                            <span class="contact-divider"></span>
                            <a href="mailto:hr@chefdepartie.com" class="address-link">hr@chefdepartie.com</a>
                            <a href="tel:+15550199" class="address-link">Phone: (888) 774-766</a>
                        </address>
    
                    </div>
                </div>
            </div>
        </div>

    `

    document.querySelector('.main').innerHTML = html
    
    renderMenu()
    selectOptions()

}


document.addEventListener('DOMContentLoaded', () => {
    homePage()

    const menuBtn = document.querySelector('#booking')
    menuBtn.addEventListener('click', () => {

        console.log('done')

    })
    
    document.querySelector('.home')
        .addEventListener('click', () => {
            homePage()
        })

    document.querySelector('.nav-logo')
        .addEventListener('click', () => {
            homePage()
        })

    document.querySelector('#view-menu')
        .addEventListener('click', () => {
                showCategory()
        })


})
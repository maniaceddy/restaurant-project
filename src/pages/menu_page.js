import { menuItems } from "./menu.js"
import { uniqueCategory } from "./select_menu2.js"
import { reservation, timeSlots } from "./reservations.js";

function activePage() {
    const navItems = document.querySelectorAll('nav li');
    
    navItems.forEach(item => {
      item.addEventListener('click', () => {
        // 1. Remove active class from the previous item
        document.querySelector('nav li.active')?.classList.remove('active');
        
        // 2. Add active class to the clicked item
        item.classList.add('active');
      });
    });
}


export let menu = document.querySelector('.menu')

// header
function header() {
    return  `
        <div class="container my-5">
            <h1 class="text-primary text-center mb-4">Our Menu</h1>

            <dl class="row">
                <dt class="col-sm-3 text-success">
                    Crafted Station by Station, Course by Course
                </dt>

                <dd class="col-sm-9 text-success">
                    Every dish at Chef de Partie is prepared with the discipline
                    of the kitchen brigade—each component perfected at its station
                    before coming together on the plate. Explore our seasonal menu below.
                </dd>
            </dl>
        </div>
    `;

}

export function showCategory() {

    let html = `<div class="container">`;

    uniqueCategory.forEach(category => {

        let dishes = menuItems.filter(dish => dish.category === category);

        html += `
            <div class="card shadow-sm mb-5">

                <div class="card-header bg-dark text-white text-center">
                    <h3 class="mb-0">${category}</h3>
                </div>

                <div class="card-body">

                    <div class="row g-4">
        `

        dishes.forEach(item => {

            html += `
                <div class="col-lg-4 col-md-6 col-sm-12">

                    <div class="card h-100">

                        <img
                            src="${item.image}"
                            class="card-img-top img-fluid img-thumbnail"
                            alt="${item.name}"
                        >

                        <div class="card-body">

                            <h5 class="card-title">
                                ${item.name}
                            </h5>

                            <p class="card-text">
                                ${item.description}
                            </p>

                        </div>

                    </div>

                </div>
            `;

        });

        html += `
                    </div>

                </div>

            </div>
        `;

    });

    html += `</div>`;

    // insert menu page
    document.querySelector(".main").innerHTML = header() + html + reservation();

    // insert reservation form
    timeSlots()

}
    
// show menu page on click menu tab
menu.addEventListener('click', () => {
    showCategory()
})



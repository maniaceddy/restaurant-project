import { menuItems } from "./menu.js"
import formatPrice from "../utils/formatPrice.js"


function renderMenu() {

    let headings = `
            <thead>
                <tr>
                    <th scope="col">Dish</th>
                    <th scope="col">Description</th>
                    <th scope="col">Price</th>
                </tr>
            </thead>
    `

    let table = `
        <table class=""table table-container table-hover>
            ${headings}
    `
    let newMenu = menuItems.filter(item => item.category === 'Starters')

    newMenu.forEach((item) => {

        table += `
            <tbody>
                <tr>
                    <td class="table-primary">${item.name}</td>
                    <td class="table-primary">${item.description}</td>
                    <td class="table-primary">${formatPrice(item.price)}</td>
                </tr>
            </tbody>
        `
    })
    
    table += `</table>`

    
    document.querySelector('#menu-item').innerHTML = `
        <div class="menu-btn-wrapper">
            <a href="#" class="menu-button" id="view-menu">
                <span>View Full Menu</span>
            </a>
        </div>
    `

    console.log(newMenu) 
}

export default renderMenu()

// console.log(menuItems) 
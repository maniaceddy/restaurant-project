import { menuItems } from "./menu.js"
import formatPrice from "../utils/formatPrice.js"
import { showCategory } from "../pages/menu_page.js"


export function renderMenu() {
    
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
        <table class="table table-hover">
            <tbody>${headings}
    `
    let newMenu = menuItems.filter(item => item.category === 'Starters')

    newMenu.forEach((item) => {

        table += `
            
                <tr>
                    <td class="table-primary">${item.name}</td>
                    <td class="table-primary">${item.description}</td>
                    <td class="table-primary">${formatPrice(item.price)}</td>
                </tr>
            
        `
    })
    
    table += `</tbody></table>`

        // menu button
    const menuBtn = `
                    <div class="menu-btn-wrapper">
                        <a href="" class="menu-button" id="view-menu">
                            <span>View Full Menu</span>
                        </a>
                    </div>
    `

    document.querySelector('#menu-item').innerHTML = table + menuBtn
    
    document.querySelector('#view-menu')
        .addEventListener('click', () => {
                showCategory()
        })

}


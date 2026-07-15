import { menuItems } from "./menu.js";

export const bookNow = document.querySelector('#book-now')

// bookNow.addEventListener('click', () => {
//     console.log('clicked')
//     // console.log(selectOptions)
//     const name = document.querySelector('#floatingInput')
//     console.log(selectOptions)

// })


// filtered category array
let uniqueCategory = [...new Set(menuItems.map(item => item.category))]

export function selectOptions() {

    let menues = `
        <select class="form-select form-select-lg mb-3 select-category" id="category-option" aria-label="Categories">    
        `
            
        uniqueCategory.forEach(category => {
            menues += `
            <option value=${category} class="category-class">${category}</option>
            `
        })
        
    menues += `</select>`

    document.querySelector('.options').innerHTML = menues

}

selectOptions()
// given a category return matching dishes
export function matchingDishes() {
    const categorySelect = document.querySelectorAll('.category-class')
    // const selectedCategory = categorySelect.value
    
    if(categorySelect.value === 'Starters') {
        console.log(categorySelect)

    }
}

matchingDishes()
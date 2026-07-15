import { menuItems } from "./menu.js";

export const bookNow = document.querySelector('#book-now')

bookNow.addEventListener('click', () => {
    console.log('clicked')
    // console.log(selectOptions)
    const name = document.querySelector('#floatingInput')
    console.log(selectOptions)

})

// filtered category array
let uniqueCategory = [...new Set(menuItems.map(category => category.category))]

export function selectOptions(array) {

    let menues = `
        <select class="form-select form-select-lg mb-3 select-category" id="category-option" aria-label="Categories">    
        `
    
        array.forEach((category, index) => {
            menues += `
            <option value=${index} class="">${category}</option>
            `
        })
        
    menues += `</select>`

    return document.querySelector('.options').innerHTML = menues

}

// console.log(uniqueCategory)

selectOptions(uniqueCategory)

// select elements from the DOM
// export function selectElement() {
//     const selects = document.querySelectorAll('.select-category')
//     const elements = [...selects].map(element => element.textContent);

    
//     const el = elements.filter(el => el.textContent === 'Starters')
//     console.log(elements)
// }
// selectElement()

// food selector option
export function selectFood(array) {
    let menues = `
            <select class="form-select form-select-lg mb-3" id="dish-option" aria-label="Dishes">
        `
    
        let currentFood = ''
        // const selects = document.querySelectorAll('.select-category')
        array.forEach((food, index) => {

        if((uniqueCategory[index] === 'Starters')) {
            currentFood = menuItems.filter(item => item.category === 'Starters')
            
            currentFood.forEach(item => {
                menues += `
                    <option value=${index} class="">${item.name}</option>
                `
            })
        }
        

    })
    
    menues += `</select>`

    document.querySelector('.dishes').innerHTML = menues
}

selectFood(menuItems)
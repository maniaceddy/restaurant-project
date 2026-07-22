import { menuItems } from "./menu.js";

export const bookNow = document.querySelector('#book-now')

// bookNow.addEventListener('click', () => {
//     console.log('clicked')
//     // console.log(selectOptions)
//     const name = document.querySelector('#floatingInput')
//     console.log(selectOptions)

// })


// filtered category array
export let uniqueCategory = [...new Set(menuItems.map(item => item.category))]

export function selectOptions() {

    let menues = `
        <select class="form-select form-select-lg mb-3 select-category" id="category-option" aria-label="Categories">    
            <option value='' class="options-class">Select category</option>

        `
            
        uniqueCategory.forEach(category => {
            menues += `
                <option value="${category}" class="options-class">${category}</option>
            `
        })
        
    menues += `</select>`

    
    document.querySelector('.options').innerHTML = menues
    handleCategoryChange()
    
}

// selectOptions()


// given a category return matching dishes
function handleCategoryChange() {
    
    document.querySelector('.select-category')
        .addEventListener('change', (e) => {     
               
            const selectedCategory = e.target.value

            let newDishes = menuItems.filter(item => item.category === selectedCategory)
           
            // console.log(newDishes)
            matchingDishes(newDishes)
        })
        
}

// handleCategoryChange()

// html for dishes options
function matchingDishes(newDishes) {
    let menues = `
        <select class="form-select form-select-lg mb-3 select-dish" id="dish-option" aria-label="Categories">    
            <option value='' class="options-class">Select dish</option>

        `
       
        newDishes.forEach(dish => {
            
            menues += `
            <option value="${dish.id}" class="options-class">${dish.name}</option>
            `
        })
        
    menues += `</select>`

    // console.log(menues)
    
    document.querySelector('.dishes').innerHTML = menues
}

// matchingDishes()
// selectOptions()
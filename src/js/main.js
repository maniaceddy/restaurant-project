// Import our custom CSS
import '../scss/styles.scss'

// Import all of Bootstrap’s JS
import * as bootstrap from 'bootstrap'

import renderMenu from '../pages/menu_data.js'
// renderMenu()

import { bookNow } from '../pages/select_menu2.js'
import { selectOptions } from '../pages/select_menu2.js'

// font awesome install - watching for dynamic html elements being added to the dom
import { dom } from '@fortawesome/fontawesome-svg-core';
dom.i2svg(); 

// MENU PAGE
import { menu } from '../pages/menu_page.js'   

// HOME PAGE
import { homePage } from '../pages/home.js'

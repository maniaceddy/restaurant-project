import { bookings, timesSlots } from "./bookings.js";


    
export function reservation() {
    return `
        <div class="row container mx-auto footer needs-validation" novalidate>
            <div class="col-lg-6 mx-auto mb-4">

                <div class="card shadow">

                    <div class="card-body">

                        <h5 class="card-title">Reserve Your Table - <em><small><mark>Make your reservation.</mark></small></em></h5>

                        <p class="card-text">
                            Join us for an evening where every detail is considered—
                            from the first course to the last.
                        </p>

                        <div class="alert alert-primary hidden" id='alert-message' role="alert">
                            Reservation Confirmed!
                        </div>

                        <!-- Name -->
                        <div class="form-floating mb-3">
                            <input
                                type="text"
                                class="form-control user-name"
                                id="customerName"
                                placeholder="John Doe"
                            >
                            <label for="customerName">Your Name</label>
                        </div>

                        <!-- Phone -->
                        <div class="form-floating mb-3">
                            <input
                                type="tel"
                                class="form-control"
                                id="customerPhone" 
                                placeholder="+265..."
                            >
                            <label for="customerPhone">Phone Number</label>
                        </div>

                        <!-- Email -->
                        <div class="form-floating mb-3">
                            <input
                                type="email"
                                class="form-control"
                                id="customerEmail" 
                                placeholder="example@email.com"
                            >
                            <label for="customerEmail">Email Address</label>
                        </div>

                        <!-- Reservation Date -->
                        <div class="form-floating mb-3">
                            <input
                                type="date"
                                class="form-control"
                                id="reservationDate" 
                            >
                            <label for="reservationDate">Reservation Date</label>
                        </div>

                        <!-- Reservation Time -->
                        <div class="form-floating mb-3 time-slots">
                        
                            
                        </div>

                        <!-- Number of Guests -->
                        <div class="form-floating mb-3">
                            <select
                                class="form-select party-size"
                                id="partySize" 
                            >
                                <option value='' selected disabled>Select Party Size</option>
                                <option value="1">1 Guest</option>
                                <option value="2">2 Guests</option>
                                <option value="3">3 Guests</option>
                                <option value="4">4 Guests</option>
                                <option value="5">5 Guests</option>
                                <option value="6">6 Guests</option>
                                <option value="7">7 Guests</option>
                                <option value="8">8 Guests</option>
                                <option value="9">9+ Guests</option>
                            </select>
                            <label for="partySize">Party Size</label>
                        </div>

                        <!-- Available Tables -->
                        <div class="options mb-4">
                            <!-- Available table options will be inserted here -->
                        </div>

                        <!-- Submit -->
                        <div class="d-grid">
                            <button
                                class="btn btn-primary"
                                id="book-now"
                            >
                                Book Now
                            </button>
                        </div>

                    </div>

                </div>

            </div>
        </div>
    `;
};


// try addevent
document.querySelector(".main").addEventListener("click", (e) => {
    // prevent selecting previous dates
    if (e.target.matches("#reservationDate")) {
        document.getElementById("reservationDate").min = 
            new Date().toISOString().split("T")[0];
        
    }
    

    if (e.target.matches("#book-now")) {

        // get inputs from DOM
        const bookNow = document.querySelector('#book-now')
        const bookedText = bookNow.textContent


        let customerName = document.querySelector('#customerName')
        let customerPhone = document.querySelector('#customerPhone')
        let customerEmail = document.querySelector('#customerEmail')
        let reservationDate = document.querySelector('#reservationDate')
        let reservationTime = document.querySelector('#reservationTime')
        let partySize = document.querySelector('#partySize')

        // console.log(
        //     `
        //     Name: ${customerName.value}, 
        //     Phone: ${customerPhone.value}, 
        //     Email: ${customerEmail.value}, 
        //     Date: ${reservationDate.value}, 
        //     Time: ${reservationTime.value}, 
        //     Party size: ${partySize.value}
        //     `
        // )
        
        // save to booking array
        if(!customerName.value.trim() || !customerPhone.value.trim() || !customerEmail.value.trim() || !reservationDate.value  || !reservationTime.value || !partySize.value) {
            console.log('inputs are empty')
            bookNow.textContent = bookedText
        } else {

            bookNow.textContent = 'Booked ✔️'
            bookNow.disabled = true

            // include unique ID for ID at the reserved time
            bookings.push({
                'Name': customerName.value.trim(),
                'Phone': customerPhone.value.trim(),
                'Email': customerEmail.value.trim(),
                'Date': reservationDate.value,
                'Time': reservationTime.value,
                'Party size': partySize.value
            })

            // log bookings array
            console.log(bookings)

            // toggle hidden class for reservation confirmation
            document.querySelector('#alert-message').classList.remove('hidden')

            setTimeout(() => {
                bookNow.disabled = false
                bookNow.textContent = bookedText

                // order confirmed
                document.querySelector('#alert-message').classList.toggle('hidden')
                
                // clear inputs
                customerName.value = '', 
                customerPhone.value = ''
                customerEmail.value = ''
                reservationDate.value = '' 
        
                // clear select options
                reservationTime.selectedIndex = 0;
                partySize.selectedIndex = 0;
            }, 1000)

        }    
        


    }       
    
});


export function timeSlots() {
    
    // populate options for available times
    let timeOptions = `
                   
                        <label for="reservationTime">Time</label>
                        
                            <select class="form-select reservationTime" id="reservationTime">
                                <!-- generating resevation time -->
                                        <option value='' selected disabled>Select a Time</option>
            `
                
            timesSlots.forEach(slot => {
                timeOptions += `
                    <option value="${slot}" class="options-class">${slot}</option>
                `
            })
            
            timeOptions += `
                </select>
            `
            
            document.querySelector('.time-slots').innerHTML = timeOptions
            
}
    
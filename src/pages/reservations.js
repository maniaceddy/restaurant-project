import { timesSlots } from "./bookings.js";

export const reservation = function reservation() {
    return `
        <div class="row container mx-auto footer">
            <div class="col-lg-6 mx-auto mb-4">

                <div class="card shadow">

                    <div class="card-body">

                        <h5 class="card-title">Reserve Your Table</h5>

                        <p class="card-text">
                            Join us for an evening where every detail is considered—
                            from the first course to the last.
                        </p>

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
                        <div class="form-floating mb-3 time-options">
                            
                            <label for="reservationTime">Time</label>
                        </div>

                        <!-- Number of Guests -->
                        <div class="form-floating mb-3">
                            <select
                                class="form-select"
                                id="partySize" 
                            >
                                <option selected disabled>Select Party Size</option>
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

        const bookNow = document.querySelector('#book-now')
        const bookedText = bookNow.textContent
        bookNow.textContent = 'Booked ✔️'

        setTimeout(() => {
            bookNow.textContent = bookedText
        }, 1000)

        // clear inputs

        // get inputs from DOM
        const customerName = document.querySelector('#customerName')
        const customerPhone = document.querySelector('#customerPhone')
        const customerEmail = document.querySelector('#customerEmail')
        const reservationDate = document.querySelector('#reservationDate')
        const partySize = document.querySelector('#partySize')

        console.log(customerName.value, customerPhone.value, customerEmail.value, reservationDate.value, partySize.value)


    }

    // customerName customerPhone customerEmail reservationDate partySize

    // populate options for available times
    // function availableTime(element) {

    //     let time = `
    //                 <select class="form-select" id="reservationTime">
    //                         <option selected disabled>Select a Time</option>
    //         `
                
    //         timesSlots.forEach(time => {
    //             time += `
    //                 <option value="${time}" class="options-class">${time}</option>
    //             `
                
    //         })
            
    //     time += `</select>`

    //     document.querySelector(element).innerHTML = time
    // }

    // availableTime('.time-options')
});


export function contactUs() {

    let html = `
            
                <div class="card container intro p-3 contact-header">
                    <h1>Contact Us</h1>
                    <h4>We'd Love to Hear From You</h4>
                </div>
            

                <form class="row needs-validation p-3" novalidate>
                    <div class="row container mx-auto footer">
                        <div class="col-lg-6 mx-auto mb-4">

                            <div class="card shadow">

                                <div class="card-body">

                                    <p class="card-text">
                                        Whether you have a question, a special request, or just want to say hello — reach out and our team will get back to you shortly.
                                    </p>

                                    <!-- Name -->
                                    <div class="form-floating mb-3">
                                        <input
                                            type="text"
                                            class="form-control"
                                            id="contact-name"
                                            placeholder="John Doe"
                                        >
                                        <label for="contact-name">Your Name</label>
                                    </div>

                                    <!-- Email -->
                                    <div class="form-floating mb-3">
                                        <input
                                            type="email"
                                            class="form-control"
                                            id="contact-email" 
                                            placeholder="example@email.com"
                                        >
                                        <label for="contact-email">Email Address</label>
                                    </div>

                                    <!--  Reason for inquiry -->
                                    <div class="form-floating mb-3">
                                        <select class="form-select" id="inquiry" aria-label="Default select example">
                                            <option selected>Select...</option>
                                            <option value="General Inquiry">General Inquiry</option>
                                            <option value="Feedback">Feedback</option>
                                            <option value="Private Event">Private Event</option>
                                            <option value="Catering">Catering</option>
                                            <option value="Press">Press</option>
                                        </select>
                                        <label for="inquiry">Reason for inquiry</label>
                                    </div>                        
                                    <!-- Textarea for message -->
                                    <div class="mb-3">
                                        <label for="contact-message" class="form-label">Message</label>
                                        <textarea class="form-control" id="contact-message" rows="4"></textarea>
                                    </div>

                                    <!-- Submit -->
                                    <div class="d-grid">
                                        <button
                                            class="btn btn-primary"
                                            id="contact-btn"
                                        >
                                            Send Message
                                        </button>
                                    </div>

                                </div>

                            </div>

                        </div>
                    </div>
                </form>
    `
    document.querySelector('.main').innerHTML = html
}

document.querySelector('.contact-us')
    .addEventListener('click', () => {
        contactUs()
    })

contactUs()

// getting contact info + message from contact form
const name = document.querySelector('#contact-name')
const email = document.querySelector('#contact-email')
const inquiry = document.querySelector('#inquiry')
const message = document.querySelector('#contact-message')

document.querySelector('#contact-btn')
    .addEventListener('click', (e) => {
        e.preventDefault()
        console.log('Sending message')
        console.log(
            `
                name: ${name.value}
                email: ${email.value}
                inquiry: ${inquiry.value}
                message: ${message.value}

            `
        )

    })
// console.log(name, email, inquiry, message)
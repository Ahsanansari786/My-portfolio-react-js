import { type FormEvent } from 'react';
import Button from './Button';

function Contact() {

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const form = event.currentTarget;
        const formData = new FormData(form);

        const name = formData.get('userName');
        const email = formData.get('email');
        const number = formData.get('contactNumber');
        const message = formData.get('message');

        const subject = encodeURIComponent(
            `Portfolio Contact - ${name}`
        );

        const body = encodeURIComponent(
            `Name: ${name}\nEmail: ${email}\nContact Number: ${number}\n\nMessage:\n${message}`
        );

        const receiverEmail = 'ahsanansari159753@gmail.com';
        window.location.href =
            `mailto:${receiverEmail}?subject=${subject}&body=${body}`;
        form.reset();
    };

    return (
        <section className="contact-me" id="contact">
            <div className="contact-form">
                <h1>Contact <span>Us</span></h1>

                <form className="contact-inputs" onSubmit={handleSubmit}>

                    <label htmlFor="user-name">User Name</label>
                    <input type="text" id="user-name" name="userName" placeholder="Enter your name" required/>

                    <label htmlFor="user-email">Email Address</label>
                    <input type="email" id="user-email" name="email" placeholder="Enter your email" required/>

                    <label htmlFor="contact-number">Contact Number</label>
                    <input type="tel" id="contact-number" name="contactNumber" placeholder="Enter your contact number" required/>

                    <label htmlFor="user-message">Message</label>
                    <textarea id="user-message" name="message" placeholder="Write your message..." rows={5} required/>

                    <Button text="Send Message" type="submit"/>
                </form>
            </div>
        </section>
    );
}

export default Contact;
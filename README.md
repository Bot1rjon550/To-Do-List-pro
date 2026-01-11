npm install aos --save
npm install @email.js/browser axios
import 'aos/dist/aos.css';

<div data-aos="fade-up">Salom</div>
fade-up → yuqoridan pastga fade animatsiya

fade-down → pastdan yuqoriga

fade-left → chapdan o‘ngga

fade-right → o‘ngdan chapga

flip-left / flip-right / flip-up / flip-down

zoom-in / zoom-out

<div data-aos="fade-up" data-aos-duration="1500">Salom</div>
Bu yerda animatsiya 1.5 soniya davom etadi.

Default qiymat: 400 ms

<div data-aos="fade-up" data-aos-delay="200">Salom</div>
Bu yerda animatsiya 200ms kechikib boshlanadi.

Default qiymat: 0 ms

<div data-aos="fade-up" data-aos-offset="100">Salom</div>
Bu yerda element 100px ko‘tarilganda animatsiya ishga tushadi.

Default: 120 px

<div data-aos="fade-up" data-aos-easing="ease-in-out">Salom</div>
Ba’zi qiymatlar:

linear

ease

ease-in

ease-out

ease-in-out

<div data-aos="fade-up" data-aos-once="true">Salom</div>
true → element sahifani scroll qilganingizda faqat bir marta animatsiya qilinadi

false → har safar scroll qilganda animatsiya ishlaydi

<div data-aos="fade-up" data-aos-anchor-placement="top-bottom">Salom</div>

top-bottom → element yuqori qismi pastga yetganda

center-center → element markazi ekranning markazida bo‘lganda

top-center, bottom-top va boshqalar

import { useState, useEffect, Fragment } from "react";
import AOS from "aos";
import emailjs from "@emailjs/browser";

export default function Home() {
const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [message, setMessage] = useState("");
useEffect(() => {
AOS.init({ duration: 1000 });
}, []);

    const serviceId = "service_srepjij";
    const templateId = "template_l54nfeq";
    const publicKey = "KJOigv_y1b1XFdkxl";
    const handlerSubmit = (e) => {
    	e.preventDefault();
    	const templateParams = {
    		from_name: name,
    		from_email: email,
    		message: message,
    	};
    	setName("");
    	setEmail("");
    	setMessage("");

    	emailjs
    		.send(serviceId, templateId, templateParams, publicKey)
    		.then((res) => {
    			console.log("Email sent successfully ✅", res.status, res.text);
    		})
    		.catch((err) => {
    			console.error("Failed to send email. ❌ Error: ", err);
    		});
    };
    return (
    	<Fragment>
    		<h1 data-aos="zoom-in">Salom</h1>
    		<h2>Salom</h2>
    		<form data-aos-offset="100" data-aos-delay="200" onSubmit={handlerSubmit} className="form w-[400px]">
    			<p id="heading">Login</p>
    			<div className="field">
    				<input placeholder="Username" value={name} name="from_name" onChange={(e) => setName(e.target.value)} className="input-field" type="text" />
    			</div>

    			<div className="field">
    				<svg className="input-icon" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
    					<path d="M13.106 7.222c0-2.967-2.249-5.032-5.482-5.032-3.35 0-5.646 2.318-5.646 5.702 0 3.493 2.235 5.708 5.762 5.708.862 0 1.689-.123 2.304-.335v-.862c-.43.199-1.354.328-2.29.328-2.926 0-4.813-1.88-4.813-4.798 0-2.844 1.921-4.881 4.594-4.881 2.735 0 4.608 1.688 4.608 4.156 0 1.682-.554 2.769-1.416 2.769-.492 0-.772-.28-.772-.76V5.206H8.923v.834h-.11c-.266-.595-.881-.964-1.6-.964-1.4 0-2.378 1.162-2.378 2.823 0 1.737.957 2.906 2.379 2.906.8 0 1.415-.39 1.709-1.087h.11c.081.67.703 1.148 1.503 1.148 1.572 0 2.57-1.415 2.57-3.643zm-7.177.704c0-1.197.54-1.907 1.456-1.907.93 0 1.524.738 1.524 1.907S8.308 9.84 7.371 9.84c-.895 0-1.442-.725-1.442-1.914z"></path>
    				</svg>

    				<input placeholder="Enter Email" value={email} name="from_email" onChange={(e) => setEmail(e.target.value)} className="input-field" type="email" />
    			</div>
    			<div className="field">
    				<textarea placeholder="Message" value={message} name="message" onChange={(e) => setMessage(e.target.value)} className="input-field" type="text" />
    			</div>
    			<div className="btn">
    				<button className="button1">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Login&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</button>
    				<button className="button2">Sign Up</button>
    			</div>
    			<button className="button3">Forgot Password</button>
    		</form>
    	</Fragment>
    );

}

<!-- <div>
				<form>
					<div>
						<input type="Name" placeholder="Name" />
					</div>
					<div>
						<input type="Surname" placeholder="Surname" />
					</div>
					<div>
						<input type="Job" placeholder="Job" />
					</div>
					<div>
						<input type="Iphone" placeholder="Iphone" />
					</div>
					<div>
						<input type="text" placeholder="img input" />
					</div>
					<div>
						<button>Save</button>
					</div>
				</form>
			</div> -->

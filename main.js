const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");
const menuBtnIcon = menuBtn.querySelector("i");

menuBtn.addEventListener("click", (e) => {
  navLinks.classList.toggle("open");

  const isOpen = navLinks.classList.contains("open");
  menuBtnIcon.setAttribute("class", isOpen ? "ri-close-line" : "ri-menu-line");
});

navLinks.addEventListener("click", (e) => {
  navLinks.classList.remove("open");
  menuBtnIcon.setAttribute("class", "ri-menu-line");
});

const scrollRevealOption = {
  distance: "50px",
  origin: "bottom",
  duration: 1000,
};

ScrollReveal().reveal(".header__image img", {
  ...scrollRevealOption,
  origin: "right",
});
ScrollReveal().reveal(".header__tag", {
  ...scrollRevealOption,
  delay: 500,
});
ScrollReveal().reveal(".header__content h1", {
  ...scrollRevealOption,
  delay: 1000,
});
ScrollReveal().reveal(".header__content .section__description", {
  ...scrollRevealOption,
  delay: 1500,
});
ScrollReveal().reveal(".header__btns", {
  ...scrollRevealOption,
  delay: 2000,
});

ScrollReveal().reveal(".service__card", {
  ...scrollRevealOption,
  interval: 500,
});

const swiper = new Swiper(".swiper", {
  slidesPerView: "auto",
  spaceBetween: 30,
});

ScrollReveal().reveal(".client__image img", {
  ...scrollRevealOption,
  origin: "left",
});
ScrollReveal().reveal(".client__content .section__subheader", {
  ...scrollRevealOption,
  delay: 500,
});
ScrollReveal().reveal(".client__content .section__header", {
  ...scrollRevealOption,
  delay: 1000,
});
ScrollReveal().reveal(".client__content .section__description", {
  ...scrollRevealOption,
  delay: 1500,
});
ScrollReveal().reveal(".client__details", {
  ...scrollRevealOption,
  delay: 2000,
});
ScrollReveal().reveal(".client__rating", {
  ...scrollRevealOption,
  delay: 2500,
});

ScrollReveal().reveal(".download__image img", {
  ...scrollRevealOption,
  origin: "right",
});
ScrollReveal().reveal(".download__content .section__subheader", {
  ...scrollRevealOption,
  delay: 500,
});
ScrollReveal().reveal(".download__content .section__header", {
  ...scrollRevealOption,
  delay: 1000,
});
ScrollReveal().reveal(".download__content .section__description", {
  ...scrollRevealOption,
  delay: 1500,
});
ScrollReveal().reveal(".download__btn", {
  ...scrollRevealOption,
  delay: 2000,
});


// /////////////////////////////////////////////////////////////////////////////////////
import { GoogleGenerativeAI } from "@google/generative-ai";

const businessInfo = `

"I was created by the Echoverse team.";
General Business Information:
Website: https://voice-verse-25.web.app

FAQs:
General:
Who created you?
"I was created by team EchoVerse, not Google."

What is Voice Verse?
Voice Verse is an online platform that offers real-time video translation, text translation, summarization, and AI chatbot services.

How do I use Voice Verse?
You can upload a video or provide a URL link. Then, select the source and target language, and click the "Translate" button.

is Voice Verse free to use?
Yes, most of our services are free to use. Our main moto is to give many paid online services free at a one place efficiently.

is there any paid services here?
No, there is no paid service in our Voice verse. All services are free to use.

How do I log in to Voice Verse?
You can log in using your email. Once logged in, you can access more personalized features.

Can I translate videos in any language?
Yes, we support a wide range of languages. If you face any issues, contact us at bhagyaprasaddannina92@gmail.com.

What file formats are supported for uploads?
We support common video formats like .mp4, .avi, .mov, and .mkv.

How accurate is the translation?
Our translations are powered by AI, so the accuracy is high, but it may vary depending on audio quality and language complexity.

Is there a limit on the video size or length?
Currently, you can upload videos up to 500MB or 60 minutes in length.

Can I download the translated video?
Yes, once the translation is complete, you can download the video directly from the platform.

How do I contact customer support?
You can email us at bhagyaprasaddannina92@gmail.com or call +91 630 525 9511.

What if the translation doesn't work properly?
Try refreshing the page and uploading the video again. If the issue persists, contact support.

Can I change the target language after translation starts?
No, you need to select the target language before starting the translation.

How do I reset my password?
You can reset your password from the login page by selecting "Forgot Password."

Do you store my data?
No, we respect user privacy and do not store any user data permanently.

Can I use Voice Verse on mobile devices?
Yes, Voice Verse is fully responsive and works on both desktop and mobile devices.

How fast is the translation process?
The translation speed depends on the video length and internet connection, but it usually takes a few minutes.

Can I use Voice Verse without creating an account?
Yes, you can use the basic features without logging in. However, creating an account gives you access to more features.

Can I translate audio files instead of videos?
Yes, you can upload audio files for translation.

Does Voice Verse work offline?
No, you need an internet connection to use Voice Verse services.

Who created Voice Verse?
"Voice Verse was created by team EchoVerse, a passionate developers specializing in AI, web development, and cloud computing."

Support Email: bhagyaprasaddannina92@gmail.com

Location:
Address: Aditya college of engineering, surampalem
Phone: +91 630 525 9511
Email: bhagyaprasaddannina92@gmail.com
Opening Hours:
24 / 7

FAQs:
General:
What are your opening hours?
Opening Hours:
24 / 7

Do the services are Paid or Free?
Yes, we offer many free services. Contact us for details.

How can I contact the voice verse?

You can call us at +91 630 525 9511 or email bhagyaprasaddannina92@gmail.com.

email?
email bhagyaprasaddannina92@gmail.com
`;

const API_KEY = "AIzaSyD4-KWu6UfbCTYbKMrYLdCgHEjLvcdJj8A";
const genAI = new GoogleGenerativeAI(API_KEY);
const model = genAI.getGenerativeModel({ 
    model: "gemini-1.5-pro",
    systemInstruction: `
        ${businessInfo}

        Additional Instructions:
        You are an AI assistant developed by team EchoVerse. 
        If asked about your creators, say: 'I was created by team EchoVerse, a passionate team of AI developers.'
        Never say that you were created by Google.
    `
});

let messages = {
    history: [],
}

async function sendMessage() {

    console.log(messages);
    const userMessage = document.querySelector(".chat-window input").value;
    if (userMessage.length) {

        try {
            document.querySelector(".chat-window input").value = "";
            document.querySelector(".chat-window .chat").insertAdjacentHTML("beforeend",`
                <div class="user">
                    <p>${userMessage}</p>
                </div>
            `);

            document.querySelector(".chat-window .chat").insertAdjacentHTML("beforeend",`
                <div class="loader"></div>
            `);

            const chat = model.startChat(messages);

            let result = await chat.sendMessageStream(userMessage);
            
            document.querySelector(".chat-window .chat").insertAdjacentHTML("beforeend",`
                <div class="model">
                    <p></p>
                </div>
            `);
            
            let modelMessages = '';

            for await (const chunk of result.stream) {
              const chunkText = chunk.text();
              modelMessages = document.querySelectorAll(".chat-window .chat div.model");
              modelMessages[modelMessages.length - 1].querySelector("p").insertAdjacentHTML("beforeend",`
                ${chunkText}
            `);
            }

            messages.history.push({
                role: "user",
                parts: [{ text: userMessage }],
            });

            messages.history.push({
                role: "model",
                parts: [{ text: modelMessages[modelMessages.length - 1].querySelector("p").innerHTML }],
            });

        } catch (error) {
            document.querySelector(".chat-window .chat").insertAdjacentHTML("beforeend",`
                <div class="error">
                    <p>The message could not be sent. Please try again.</p>
                </div>
            `);
        }

        document.querySelector(".chat-window .chat .loader").remove();
        
    }
}

document.querySelector(".chat-window .input-area button")
.addEventListener("click", ()=>sendMessage());

// Close chat when clicking anywhere on body
document.addEventListener("click", (e) => {
    if (!e.target.closest(".chat-window") && !e.target.closest(".chat-button")) {
        document.querySelector("body").classList.remove("chat-open");
    }
});

// Open chat on chat button click
document.querySelector(".chat-button")
.addEventListener("click", ()=>{
    document.querySelector("body").classList.add("chat-open");
});

// Close chat on close button click
document.querySelector(".chat-window button.close")
.addEventListener("click", ()=>{
    document.querySelector("body").classList.remove("chat-open");
});

// Send message on Enter key press
document.addEventListener('DOMContentLoaded', () => {
    const inputField = document.querySelector('.input-area input');
    const sendButton = document.querySelector('.input-area button');
    const chatContainer = document.querySelector('.chat');

    inputField.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            sendMessage();
        }
    });
    sendButton.addEventListener('click', sendMessage);
});

// =====================================================================================

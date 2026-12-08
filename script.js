
// 3 line menue

function showSidebar(){
    const sidebar =document.querySelector('.menu')
    if(sidebar.style.display=== 'flex'){
        sidebar.style.display= 'none'
    }
    else{
        sidebar.style.display= 'flex'
    }
    
}

// Course recommendations
const interest = document.querySelector("#course-interest");
const recommendButton = document.querySelector("#recommend-button");
const recommendResult = document.querySelector("#recommend-result");

if (recommendButton) {
    recommendButton.addEventListener("click", function() {
        let choice = interest.value;

        if (choice === "Programming") {
            recommendResult.textContent = "Recommended Courses: Python Basics, C++ Programming, Web Development, JavaScript Fundamentals";
        } else if (choice === "Mechanical") {
            recommendResult.textContent = "Recommended Courses: Engineering Mechanics, Machine Design, Thermodynamics, Fluid Mechanics";
        } else if (choice === "Design") {
            recommendResult.textContent = "Recommended Courses: AutoCAD, CATIA, SolidWorks, 3D Modeling";
        } else if (choice === "AI") {
            recommendResult.textContent = "Recommended Courses: Python for AI, Machine Learning, Deep Learning, Data Science";
        }
    });
}

// Event form
const eventForm = document.querySelector(".event-form");
const registerMessage = document.querySelector("#register-message");

if (eventForm) {
    eventForm.addEventListener("submit", function(e) {
        e.preventDefault();

        registerMessage.textContent =
        "Registration Successful! You have successfully registered for this event.";
    });
}

// Club voting
let football = 0;
let band = 0;
let coding = 0;
const voteButton = document.querySelector("#vote-button");
const voteResult = document.querySelector("#vote-result");

if (voteButton) {
    voteButton.addEventListener("click", function() {
        let choice = document.querySelector("#club-vote").value;

        if (choice === "Football") football++;
        else if (choice === "Band") band++;
        else if (choice === "Coding") coding++;

        voteResult.textContent = "Football: " + football + " | Band: " + band + " | Coding: " + coding;
    });
}

// Contact form
const contactForm = document.querySelector("#contact-form");
const sendMessage = document.querySelector("#send-message");

if (contactForm) {
    contactForm.addEventListener("submit", function(e) {
        e.preventDefault();

        let name = document.querySelector("#contact-name").value.trim();
        let email = document.querySelector("#contact-mail").value.trim();

        if (name === "" && email=="" ) {
            sendMessage.textContent = "Please enter your name and email address.";
            return;
        }
        else if (name === "") {
            sendMessage.textContent = "Please enter your name .";
            return;
        }
        else if (email=="" ) {
            sendMessage.textContent = "Please enter your email address.";
            return;
        }
        sendMessage.textContent = "Thank you, " + name + "! Your message has been sent successfully. We will contact you soon.";
    });
}

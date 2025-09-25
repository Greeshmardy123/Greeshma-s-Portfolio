document.addEventListener('DOMContentLoaded', function() {
    
    // Get the current page's filename (e.g., 'index.html', 'contact.html')
    const currentPage = window.location.pathname.split("/").pop();

    // ----------------------------------------------------
    // 1. Dynamic Year (Runs on all pages)
    // ----------------------------------------------------
    const yearSpan = document.getElementById("year");
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // ----------------------------------------------------
    // 2. Mobile Navigation (Hamburger Menu) (Runs on all pages)
    // ----------------------------------------------------
    const menuToggle = document.getElementById('mobile-menu-toggle');
    const navMenu = document.getElementById('nav-menu');

    // Toggle menu visibility when the hamburger icon is clicked
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }

    // Close menu when a link is clicked
    const navLinks = navMenu ? navMenu.querySelectorAll('a') : [];
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
            }
        });
    });

    // ----------------------------------------------------
    // 3. Contact Form Submission (Runs ONLY on contact.html)
    // ----------------------------------------------------
    if (currentPage === 'contact.html') {
        const contactForm = document.getElementById("contactForm");
        const thankYouMessage = document.getElementById("thankYouMessage");

        if (contactForm && thankYouMessage) {
            contactForm.addEventListener("submit", function (e) {
                e.preventDefault();

                // 1. Hide the form
                contactForm.classList.add("hidden");

                // 2. Show the thank you message
                thankYouMessage.innerHTML = "<h2>Thank You!</h2>Your submission has been recorded. I'll get back to you soon.";
                thankYouMessage.classList.remove("hidden");

                // Optional: Hide the thank you message and show the form again after 6 seconds
                setTimeout(() => {
                    thankYouMessage.classList.add("hidden");
                    contactForm.classList.remove("hidden");
                    contactForm.reset(); 
                }, 6000); 
            });
        }
    }


    // ----------------------------------------------------
    // 4. Typing Effect (Runs ONLY on index.html)
    // ----------------------------------------------------
    if (currentPage === 'index.html' || currentPage === '') {
        const typingText = document.querySelector(".typing");
        const roles = ["Frontend Developer", "IoT Developer", "Tech Enthusiast"];
        let i = 0; 
        let j = 0; 
        let isDeleting = false;

        function type() {
            if (!typingText) return;
            
            let currentRole = roles[i];
            
            if (!isDeleting && j < currentRole.length) {
                // Typing forward
                typingText.textContent += currentRole.charAt(j);
                j++;
            } else if (isDeleting && j > 0) {
                // Deleting backward
                typingText.textContent = currentRole.substring(0, j - 1);
                j--;
            }

            let speed = isDeleting ? 50 : 100;

            if (!isDeleting && j === currentRole.length) {
                speed = 1500; 
                isDeleting = true;
            } else if (isDeleting && j === 0) {
                isDeleting = false;
                i = (i + 1) % roles.length; 
                speed = 500; 
            }

            setTimeout(type, speed);
        }
        type();
    }
});
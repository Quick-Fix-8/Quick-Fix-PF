document.addEventListener('DOMContentLoaded', function() {
    // Mobile Menu Toggle
    let menuBtn = document.querySelector('#menu-btn');
    let navbar = document.querySelector('.navbar');
    
    menuBtn.onclick = () => {
        menuBtn.classList.toggle('fa-times');
        navbar.classList.toggle('active');
    };
    
    window.onscroll = () => {
        menuBtn.classList.remove('fa-times');
        navbar.classList.remove('active');
        
        // Sticky Header
        if(window.scrollY > 0) {
            document.querySelector('.header').classList.add('active');
        } else {
            document.querySelector('.header').classList.remove('active');
        }
    };
    
    // Contact Form Submission
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('form-message');
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;
        
        // Simple validation
        if(name === '' || email === '' || message === '') {
            formMessage.textContent = 'Please fill in all fields';
            formMessage.classList.add('error');
            formMessage.classList.remove('success');
            formMessage.style.display = 'block';
            return;
        }
        
        // Here you would typically send the form data to a server
        // For this example, we'll just simulate a successful submission
        formMessage.textContent = 'Thank you for your message! We will contact you soon.';
        formMessage.classList.add('success');
        formMessage.classList.remove('error');
        formMessage.style.display = 'block';
        
        // Reset form
        contactForm.reset();
        
        // Hide message after 5 seconds
        setTimeout(() => {
            formMessage.style.display = 'none';
        }, 5000);
    });
    
    // Smooth Scrolling for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if(targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 70,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Add active class to current section in navbar
    window.addEventListener('scroll', () => {
        const scrollPosition = window.scrollY;
        
        document.querySelectorAll('section').forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if(scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                document.querySelectorAll('.navbar a').forEach(link => {
                    link.classList.remove('active');
                    if(link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });
    
    // Initialize with home section active
    document.querySelector('.navbar a[href="#home"]').classList.add('active');
    
    // Product hover effect
    const productBoxes = document.querySelectorAll('.products .box');
    productBoxes.forEach(box => {
        box.addEventListener('mouseenter', () => {
            box.querySelector('.content').style.transform = 'translateY(-10px)';
        });
        
        box.addEventListener('mouseleave', () => {
            box.querySelector('.content').style.transform = 'translateY(0)';
        });
    });
    
    // Testimonial auto-rotation (optional)
    let currentTestimonial = 0;
    const testimonials = document.querySelectorAll('.testimonials .box');
    
    function rotateTestimonials() {
        testimonials.forEach(testimonial => {
            testimonial.style.display = 'none';
        });
        
        currentTestimonial = (currentTestimonial + 1) % testimonials.length;
        testimonials[currentTestimonial].style.display = 'block';
    }
    
    // Uncomment to enable auto-rotation
    // setInterval(rotateTestimonials, 5000);
});
/**
 * AURA LUXURY SALON & SPA - Master Script
 * Version: 2.0 (Updated Navigation & Interaction)
 */

document.addEventListener('DOMContentLoaded', function() {

    /* ============================================================
       1. MOBILE NAVIGATION LOGIC
       ============================================================ */
    // Select the hamburger icon and the navigation links container
    const hamburgerMenu = document.getElementById('hamburgerMenu');
    const navLinks = document.getElementById('navLinks');

    // Check if both elements exist before adding events
    if (hamburgerMenu && navLinks) {
        hamburgerMenu.addEventListener('click', function() {
            // Toggle the 'nav-active' class on the UL to slide it in/out
            navLinks.classList.toggle('nav-active');
            
            // Toggle the 'toggle' class on the hamburger to animate the lines into an 'X'
            hamburgerMenu.classList.toggle('toggle');
            
            // Helpful log to verify it is working
            console.log('Hamburger Clicked: Navigation state toggled.');
        });
    }

    // Close the mobile menu automatically when any link inside it is clicked
    const individualLinks = document.querySelectorAll('.nav-links li a');
    individualLinks.forEach(function(link) {
        link.addEventListener('click', function() {
            if (navLinks.classList.contains('nav-active')) {
                navLinks.classList.remove('nav-active');
                hamburgerMenu.classList.remove('toggle');
            }
        });
    });


    /* ============================================================
       2. SCROLL REVEAL (INTERSECTION OBSERVER)
       ============================================================ */
    // This makes elements fade and slide up as the user scrolls down
    const revealOptions = {
        root: null, // Relative to the browser viewport
        threshold: 0.1, // Trigger when 10% of the element is visible
        rootMargin: "0px"
    };

    const revealObserver = new IntersectionObserver(function(entries, observer) {
        entries.forEach(function(entry) {
            // If the element enters the view
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Stop observing once the animation has finished
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    // Attach the observer to every element with the 'reveal' class
    const elementsToReveal = document.querySelectorAll('.reveal');
    elementsToReveal.forEach(function(element) {
        revealObserver.observe(element);
    });


    /* ============================================================
       3. GALLERY LIGHTBOX LOGIC
       ============================================================ */
    // This allows images in the gallery to be viewed in full-screen
    const allGalleryItems = document.querySelectorAll('.gallery-item');

    allGalleryItems.forEach(function(item) {
        item.addEventListener('click', function() {
            // Find the image inside the clicked gallery div
            const img = item.querySelector('img');
            if (img) {
                const srcValue = img.getAttribute('src');
                const altValue = img.getAttribute('alt');
                createLightbox(srcValue, altValue);
            }
        });
    });

    function createLightbox(src, alt) {
        // Create the background overlay
        const lightboxOverlay = document.createElement('div');
        lightboxOverlay.setAttribute('id', 'lightbox');

        // Build the internal HTML structure
        lightboxOverlay.innerHTML = `
            <div class="lightbox-content">
                <span class="close-lightbox" id="closeLightbox">&times;</span>
                <img src="${src}" alt="${alt}">
            </div>
        `;

        document.body.appendChild(lightboxOverlay);

        // Prevent the background body from scrolling while viewing an image
        document.body.style.overflow = 'hidden';

        // Close logic: Click the 'X' or click anywhere on the dark background
        lightboxOverlay.addEventListener('click', function(event) {
            if (event.target.id === 'lightbox' || event.target.id === 'closeLightbox') {
                document.body.removeChild(lightboxOverlay);
                document.body.style.overflow = 'auto'; // Re-enable scrolling
            }
        });
    }


    /* ============================================================
       4. APPOINTMENT FORM HANDLING
       ============================================================ */
    const appointmentForm = document.getElementById('appointmentForm');

    if (appointmentForm) {
        appointmentForm.addEventListener('submit', function(event) {
            // Prevent the page from refreshing on submit
            event.preventDefault();

            // Extract values for verification
            const customerName = document.getElementById('name').value;
            const customerService = document.getElementById('service').value;

            // Log the data (in a real app, you would send this to a server here)
            console.log('Submission for: ' + customerName + ' for service: ' + customerService);

            // Replace the form content with a success message
            displaySuccessMessage(customerName);
        });
    }

    function displaySuccessMessage(name) {
        const formContainer = document.querySelector('.contact-form-wrapper');
        if (formContainer) {
            formContainer.style.textAlign = 'center';
            formContainer.innerHTML = `
                <div class="reveal active">
                    <h2 style="font-family: 'Playfair Display', serif; font-size: 2.5rem; margin-bottom: 20px;">Selection Received</h2>
                    <p>Thank you, ${name}. Our concierge will contact you shortly to confirm your preferred time.</p>
                    <br><br>
                    <button class="btn btn-gold" onclick="window.location.reload()">Return</button>
                </div>
            `;
        }
    }

});
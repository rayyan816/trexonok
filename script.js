// --- script.js (FINAL, CORRECTED VERSION for ALL .png IMAGES) ---

// ================= GLOBAL VARIABLES & MOBILE MENU TOGGLE =================
const menuToggle = document.querySelector('.menu-toggle');
const navUl = document.querySelector('nav ul');

if (menuToggle && navUl) {
    menuToggle.addEventListener('click', () => {
        navUl.classList.toggle('show');
    });
}

document.addEventListener('DOMContentLoaded', function() {
    // Initialize configuration object (accessible globally within DOMContentLoaded scope)
    const config = {
        model: null,
        performance: null,
        drivetrain: null,
        exterior: null,
        wheels: null,
        steering: null,
        seats: null,
        doors: null,
        autopilot: null,
        interiorFinish: null,
        basePrice: 0,
        totalExtras: 0
    };

    const mainCarImage = document.getElementById('main-car-image');

    // ================= HELPER FUNCTIONS =================

    function getColorSuffix(colorName) {
        // Returns the lowercase suffix used in the image file names
        switch(colorName) {
            case 'Trexon White': return 'white';
            case 'Electric Blue Metallic': return 'blue';
            case 'Abyssal Black': return 'black';
            default: return 'white'; // Default
        }
    }

    // ================= CORRECTED updateCarImage() FUNCTION (Now ALWAYS .png) =================

    function updateCarImage() {
        if (!mainCarImage || !config.model || !config.exterior) {
            console.log("Image update skipped: Missing element, model, or exterior config.");
            return;
        }

        // 1. Get the model number (1, 2, or 3)
        let modelNumber = '';
        if (config.model === 'Sport Plus 360 X') {
            modelNumber = '1';
        } else if (config.model === 'Samseron 333') {
            modelNumber = '3';
        } else if (config.model === 'Sniperward 4K') {
            modelNumber = '2';
        }
        
        if (!modelNumber) return;

        // 2. Normalize the color to the lowercase suffix (e.g., 'white')
        const colorSuffix = getColorSuffix(config.exterior); 

        // 3. CRITICAL FIX: The extension is always .png, as confirmed by your file list.
        const extension = '.png';
        
        // 4. Build the final, all-lowercase filename for Netlify/Linux compatibility
        const filename = `trexon${modelNumber}_${colorSuffix}${extension}`;
        
        // 5. Set the source. Ensure 'images/' is the correct folder name!
        const imagePath = `./images/${filename}`; 

        mainCarImage.src = imagePath;
        
        console.log("Attempting to load image:", imagePath); 
    }
    // ================= END CORRECTED FUNCTION =================


    function updateTotalPrice() {
        let total = config.basePrice || 0;

        // Add all option prices (using logical OR operator for safety)
        total += config.performancePrice || 0;
        total += config.drivetrainPrice || 0;
        total += config.exteriorPrice || 0;
        total += config.wheelsPrice || 0;
        total += config.steeringPrice || 0;
        total += config.seatsPrice || 0;
        total += config.doorsPrice || 0;
        total += config.autopilotPrice || 0;
        total += config.interiorPrice || 0;

        config.totalPrice = total;

        // Update ALL price elements on the page
        const totalPriceElements = document.querySelectorAll('#total-price');
        totalPriceElements.forEach(element => {
            element.textContent = `$${total.toLocaleString()}`;
        });
    }

    function updateSummary() {
        document.getElementById('summary-model').textContent = config.model || 'N/A';
        document.getElementById('summary-performance').textContent = config.performance || 'N/A';
        document.getElementById('summary-drivetrain').textContent = config.drivetrain || 'N/A';
        document.getElementById('summary-exterior').textContent = config.exterior || 'N/A';
        document.getElementById('summary-wheels').textContent = config.wheels || 'N/A';
        document.getElementById('summary-steering').textContent = config.steering || 'N/A';
        document.getElementById('summary-seats').textContent = config.seats || 'N/A';
        document.getElementById('summary-doors').textContent = config.doors || 'N/A';
        document.getElementById('summary-autopilot').textContent = config.autopilot || 'N/A';
        document.getElementById('summary-interior-finish').textContent = config.interiorFinish || 'N/A';
    }

    // ================= CHECK IF INTERIOR FEATURES ARE COMPLETE =================
    function checkInteriorFeaturesComplete() {
        const nextButton = document.querySelector('#step-interior-features .btn-next');
        if (nextButton) {
             if (config.steering && config.seats && config.doors) {
                 nextButton.disabled = false;
             } else {
                 nextButton.disabled = true;
             }
        }
    }

    // =======================================================
    //   FUNCTION 1: BUILD.HTML (Configurator Logic and Link Update)
    // =======================================================
    function handleBuildPageLogic() {
        
        // ================= STEP NAVIGATION =================
        const nextButtons = document.querySelectorAll('.btn-next');
        const backButtons = document.querySelectorAll('.btn-back');

        // Next button functionality
        nextButtons.forEach(button => {
            button.addEventListener('click', function() {
                const currentStep = this.closest('.config-step');
                const nextStepId = this.getAttribute('data-next-step');
                const nextStep = document.getElementById(nextStepId);

                if (currentStep && nextStep) {
                    currentStep.classList.remove('active-step');
                    currentStep.classList.add('hidden-step');
                    nextStep.classList.remove('hidden-step');
                    nextStep.classList.add('active-step');

                    if (nextStepId === 'step-summary') {
                        updateSummary();
                    }
                }
            });
        });

        // Back button functionality
        backButtons.forEach(button => {
            button.addEventListener('click', function() {
                const currentStep = this.closest('.config-step');
                const prevStepId = this.getAttribute('data-prev-step');
                const prevStep = document.getElementById(prevStepId);

                if (currentStep && prevStep) {
                    currentStep.classList.remove('active-step');
                    currentStep.classList.add('hidden-step');
                    prevStep.classList.remove('hidden-step');
                    prevStep.classList.add('active-step');
                }
            });
        });

        // ================= MODEL SELECTION =================
        const modelOptions = document.querySelectorAll('#step-model .config-option');
        let selectedModel = null;

        modelOptions.forEach(option => {
            option.addEventListener('click', function() {
                modelOptions.forEach(opt => opt.classList.remove('selected'));
                this.classList.add('selected');
                selectedModel = this;
                config.model = this.getAttribute('data-model');
                config.basePrice = parseInt(this.getAttribute('data-base-price'));
                updateCarImage();
                document.querySelector('#step-model .btn-next').disabled = false;
                updateTotalPrice();
            });
        });

        // ================= PERFORMANCE SELECTION =================
        const performanceOptions = document.querySelectorAll('#step-performance .config-option');

        performanceOptions.forEach(option => {
            option.addEventListener('click', function() {
                performanceOptions.forEach(opt => opt.classList.remove('selected'));
                this.classList.add('selected');
                config.performance = this.getAttribute('data-performance');
                config.performancePrice = parseInt(this.getAttribute('data-price'));
                document.querySelector('#step-performance .btn-next').disabled = false;
                updateTotalPrice();
            });
        });

        // ================= DRIVETRAIN SELECTION =================
        const drivetrainOptions = document.querySelectorAll('#step-drivetrain .config-option');

        drivetrainOptions.forEach(option => {
            option.addEventListener('click', function() {
                drivetrainOptions.forEach(opt => opt.classList.remove('selected'));
                this.classList.add('selected');
                config.drivetrain = this.getAttribute('data-drivetrain');
                config.drivetrainPrice = parseInt(this.getAttribute('data-price'));
                document.querySelector('#step-drivetrain .btn-next').disabled = false;
                updateTotalPrice();
            });
        });

        // ================= EXTERIOR COLOR SELECTION =================
        const colorButtons = document.querySelectorAll('.color-btn');

        colorButtons.forEach(button => {
            button.addEventListener('click', function() {
                colorButtons.forEach(btn => btn.classList.remove('selected'));
                this.classList.add('selected');
                config.exterior = this.getAttribute('data-color');
                config.exteriorPrice = parseInt(this.getAttribute('data-price'));
                updateCarImage();
                document.querySelector('#step-exterior .btn-next').disabled = false;
                updateTotalPrice();
            });
        });

        // ================= WHEELS SELECTION =================
        const wheelOptions = document.querySelectorAll('#step-wheels .config-option');

        wheelOptions.forEach(option => {
            option.addEventListener('click', function() {
                wheelOptions.forEach(opt => opt.classList.remove('selected'));
                this.classList.add('selected');
                config.wheels = this.getAttribute('data-wheels');
                config.wheelsPrice = parseInt(this.getAttribute('data-price'));
                document.querySelector('#step-wheels .btn-next').disabled = false;
                updateTotalPrice();
            });
        });

        // ================= STEERING SELECTION =================
        const steeringOptions = document.querySelectorAll('#step-interior-features .steering-options .config-option');

        steeringOptions.forEach(option => {
            option.addEventListener('click', function() {
                steeringOptions.forEach(opt => opt.classList.remove('selected'));
                this.classList.add('selected');
                config.steering = this.getAttribute('data-steering');
                config.steeringPrice = parseInt(this.getAttribute('data-price'));
                checkInteriorFeaturesComplete();
                updateTotalPrice();
            });
        });

        // ================= SEATS SELECTION =================
        const seatOptions = document.querySelectorAll('#step-interior-features .seat-options .config-option');

        seatOptions.forEach(option => {
            option.addEventListener('click', function() {
                seatOptions.forEach(opt => opt.classList.remove('selected'));
                this.classList.add('selected');
                config.seats = this.getAttribute('data-seats');
                config.seatsPrice = parseInt(this.getAttribute('data-price'));
                checkInteriorFeaturesComplete();
                updateTotalPrice();
            });
        });

        // ================= DOORS SELECTION =================
        const doorOptions = document.querySelectorAll('#step-interior-features .door-options .config-option');

        doorOptions.forEach(option => {
            option.addEventListener('click', function() {
                doorOptions.forEach(opt => opt.classList.remove('selected'));
                this.classList.add('selected');
                config.doors = this.getAttribute('data-doors');
                config.doorsPrice = parseInt(this.getAttribute('data-price'));
                checkInteriorFeaturesComplete();
                updateTotalPrice();
            });
        });

        // ================= AUTOPILOT SELECTION =================
        const autopilotOptions = document.querySelectorAll('#step-autopilot .config-option');

        autopilotOptions.forEach(option => {
            option.addEventListener('click', function() {
                autopilotOptions.forEach(opt => opt.classList.remove('selected'));
                this.classList.add('selected');
                config.autopilot = this.getAttribute('data-autopilot');
                config.autopilotPrice = parseInt(this.getAttribute('data-price'));
                document.querySelector('#step-autopilot .btn-next').disabled = false;
                updateTotalPrice();
            });
        });

        // ================= INTERIOR FINISH SELECTION =================
        const interiorOptions = document.querySelectorAll('#step-interior-finish .config-option');

        interiorOptions.forEach(option => {
            option.addEventListener('click', function() {
                interiorOptions.forEach(opt => opt.classList.remove('selected'));
                this.classList.add('selected');
                config.interiorFinish = this.getAttribute('data-interior');
                config.interiorPrice = parseInt(this.getAttribute('data-price'));
                document.querySelector('#step-interior-finish .btn-next').disabled = false;
                updateTotalPrice();
            });
        });
        
        // ================= DATA TRANSFER TO ORDER.HTML =================
        const placeOrderLink = document.getElementById('place-order-btn');

        if (placeOrderLink) {
            placeOrderLink.addEventListener('click', function(event) {
                // Collect all configuration data for URL
                const data = {
                    'Car Model': document.getElementById('summary-model').textContent,
                    'Performance Package': document.getElementById('summary-performance').textContent,
                    'Drivetrain': document.getElementById('summary-drivetrain').textContent,
                    'Exterior Color': document.getElementById('summary-exterior').textContent,
                    'Wheels': document.getElementById('summary-wheels').textContent,
                    'Steering Wheel': document.getElementById('summary-steering').textContent,
                    'Seating': document.getElementById('summary-seats').textContent,
                    'Doors': document.getElementById('summary-doors').textContent,
                    'Autonomy Suite': document.getElementById('summary-autopilot').textContent,
                    'Interior Finish': document.getElementById('summary-interior-finish').textContent,
                    'FINAL PRICE': document.getElementById('total-price').textContent
                };

                // Build the Query String for the URL
                const params = new URLSearchParams();
                for (const key in data) {
                    if (data[key] && data[key] !== 'N/A' && data[key] !== '$0') {
                        params.append(key, data[key]);
                    }
                }

                // Set the link's href to the new URL containing data
                this.href = this.href.split('?')[0] + '?' + params.toString();
            });
        }
        
        // ================= INITIALIZATION: SET DEFAULTS ON LOAD =================
        
        // 1. Set Default Color and Configuration
        const defaultColorButton = document.querySelector('.color-btn[data-color="Trexon White"]');
        if (defaultColorButton) {
            defaultColorButton.classList.add('selected');
            config.exterior = defaultColorButton.getAttribute('data-color');
            config.exteriorPrice = parseInt(defaultColorButton.getAttribute('data-price')) || 0;
        }

        // 2. Set Default Model and Configuration
        const defaultModelOption = document.querySelector('#step-model .config-option');
        if (defaultModelOption) {
            defaultModelOption.classList.add('selected');
            config.model = defaultModelOption.getAttribute('data-model');
            config.basePrice = parseInt(defaultModelOption.getAttribute('data-base-price')) || 0;
            updateCarImage(); // Call updateCarImage AFTER model/exterior are set
        }

        updateTotalPrice();
        // Enable next button for model since we have a default selected
        const modelNextButton = document.querySelector('#step-model .btn-next');
        if (modelNextButton) {
            modelNextButton.disabled = false;
        }
    }

    // =======================================================
    //   FUNCTION 2: ORDER.HTML (Receive Data & Submit Form to Netlify)
    // =======================================================
    function handleOrderPageLogic() {
        const queryString = window.location.search;
        const urlParams = new URLSearchParams(queryString);

        const customerForm = document.getElementById('final-customer-form');
        const submissionMessage = document.getElementById('submission-message');
        const configDisplay = document.getElementById('final-config-output');

        if (!customerForm || !submissionMessage || !configDisplay) return;

        // --- A. Display Config and Insert Hidden Fields ---
        let hiddenInputsHTML = '';
        let displayHTML = '<h2>Your Custom Trexon Configuration</h2><ul>';

        urlParams.forEach((value, key) => {
            // Display data to the user
            displayHTML += `<li><strong>${key}:</strong> ${value}</li>`;

            // Create hidden input to send to the server
            hiddenInputsHTML += `<input type="hidden" name="${key}" value="${value}">`;
        });

        displayHTML += '</ul>';

        configDisplay.innerHTML = displayHTML;

        // Insert hidden fields at the start of the form
        customerForm.insertAdjacentHTML('afterbegin', hiddenInputsHTML);

        // --- B. Handle Form Submission to Netlify Endpoint ---
        customerForm.addEventListener('submit', async function(event) {
            event.preventDefault(); // Stop page reload

            submissionMessage.textContent = 'Processing your order...';
            submissionMessage.style.color = 'orange';

            // Convert all form data (visible + hidden) to JSON
            const formData = new FormData(this);
            const data = Object.fromEntries(formData.entries());

            try {
                // Fetch to your Netlify serverless function
                const response = await fetch('/api/submit-order', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(data)
                });

                const result = await response.json();

                if (response.ok && result.success) {
                    submissionMessage.textContent = `Order received! ID: ${result.orderId}. We will contact you soon.`;
                    submissionMessage.style.color = 'green';
                    this.reset();
                    this.style.display = 'none'; // Hide the form
                } else {
                    submissionMessage.textContent = `Order failed: ${result.message || 'Server error'}`;
                    submissionMessage.style.color = 'red';
                }

            } catch (error) {
                console.error('Submission Error:', error);
                submissionMessage.textContent = 'An unexpected connection error occurred. Check server logs.';
                submissionMessage.style.color = 'red';
            }
        });
    }

    // ================= MAIN ENTRY POINT =================
    // Decide which set of logic to run based on the current page
    if (window.location.pathname.includes('build.html') || window.location.pathname.endsWith('/')) {
        handleBuildPageLogic();
    } else if (window.location.pathname.includes('order.html')) {
        handleOrderPageLogic();
    }
});
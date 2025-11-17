// Email form handler for Google Sheets

document.addEventListener('DOMContentLoaded', function() {
    const form = document.querySelector('.email-form');
    const emailInput = document.querySelector('.email-input');
    const submitButton = document.querySelector('.submit-button');
    
    if (!form || !emailInput) return;
    
    // Remove the default value from email input
    if (emailInput.value === 'jane@example.com') {
        emailInput.value = '';
    }
    
    form.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const email = emailInput.value.trim();
        
        // Basic email validation
        if (!email || !isValidEmail(email)) {
            showMessage('Please enter a valid email address', 'error');
            return;
        }
        
        // Disable form during submission
        submitButton.disabled = true;
        submitButton.style.opacity = '0.6';
        submitButton.style.cursor = 'not-allowed';
        
        try {
            await saveToSheets(email);
            showMessage('Thanks! We\'ll be in touch soon.', 'success');
            emailInput.value = '';
        } catch (error) {
            console.error('Error saving email:', error);
            showMessage('Something went wrong. Please try again.', 'error');
        } finally {
            // Re-enable form
            submitButton.disabled = false;
            submitButton.style.opacity = '1';
            submitButton.style.cursor = 'pointer';
        }
    });
    
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    async function saveToSheets(email) {
        const { webAppUrl } = CONFIG.sheets;
        
        if (!webAppUrl || webAppUrl === 'YOUR_GOOGLE_APPS_SCRIPT_URL') {
            throw new Error('Google Sheets configuration is missing. Please update config.js');
        }
        
        const response = await fetch(webAppUrl, {
            method: 'POST',
            mode: 'no-cors', // Google Apps Script requires no-cors
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                email: email,
                timestamp: new Date().toISOString()
            })
        });
        
        // With no-cors, we can't check response status
        // Assume success if no error is thrown
        return { success: true };
    }
    
    function showMessage(message, type) {
        // Remove existing message
        const existingMessage = document.querySelector('.form-message');
        if (existingMessage) {
            existingMessage.remove();
        }
        
        // Create message element
        const messageEl = document.createElement('div');
        messageEl.className = `form-message form-message-${type}`;
        messageEl.textContent = message;
        messageEl.style.cssText = `
            margin-top: 0;
            margin-bottom: 24px;
            padding: 12px 16px;
            border-radius: 8px;
            font-size: 14px;
            ${type === 'success' 
                ? 'background: #d1fae5; color: #065f46; border: 1px solid #6ee7b7;' 
                : 'background: #fee2e2; color: #991b1b; border: 1px solid #fca5a5;'
            }
        `;
        
        // Insert message after the form (not inside it)
        form.parentNode.insertBefore(messageEl, form.nextSibling);
        
        // Auto-remove success message after 5 seconds
        if (type === 'success') {
            setTimeout(() => {
                messageEl.remove();
            }, 5000);
        }
    }
});

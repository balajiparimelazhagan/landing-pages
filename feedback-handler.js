// Feedback form handler for Google Sheets

document.addEventListener('DOMContentLoaded', function() {
    const form = document.querySelector('.feedback-form');
    const feedbackTextarea = document.querySelector('.feedback-textarea');
    const submitButton = document.querySelector('.feedback-submit-button');
    
    if (!form || !feedbackTextarea) return;
    
    form.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const feedback = feedbackTextarea.value.trim();
        
        // Basic validation
        if (!feedback || feedback.length < 10) {
            showMessage('Please provide at least 10 characters of feedback', 'error');
            return;
        }
        
        // Disable form during submission
        submitButton.disabled = true;
        submitButton.textContent = 'Submitting...';
        
        try {
            await saveFeedback(feedback);
            showMessage('Thank you for your feedback! We appreciate your input.', 'success');
            feedbackTextarea.value = '';
        } catch (error) {
            console.error('Error saving feedback:', error);
            showMessage('Something went wrong. Please try again.', 'error');
        } finally {
            // Re-enable form
            submitButton.disabled = false;
            submitButton.textContent = 'Submit Feedback';
        }
    });
    
    async function saveFeedback(feedback) {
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
                feedback: feedback,
                timestamp: new Date().toISOString()
            })
        });
        
        // With no-cors, we can't check response status
        // Assume success if no error is thrown
        return { success: true };
    }
    
    function showMessage(message, type) {
        // Remove existing message
        const existingMessage = document.querySelector('.feedback-message');
        if (existingMessage) {
            existingMessage.remove();
        }
        
        // Create message element
        const messageEl = document.createElement('div');
        messageEl.className = `feedback-message feedback-message-${type}`;
        messageEl.textContent = message;
        messageEl.style.cssText = `
            margin-top: 0;
            margin-bottom: 16px;
            padding: 12px 16px;
            border-radius: 8px;
            font-size: 14px;
            ${type === 'success' 
                ? 'background: #d1fae5; color: #065f46; border: 1px solid #6ee7b7;' 
                : 'background: #fee2e2; color: #991b1b; border: 1px solid #fca5a5;'
            }
        `;
        
        // Insert message before the form
        form.parentNode.insertBefore(messageEl, form);
        
        // Auto-remove success message after 5 seconds
        if (type === 'success') {
            setTimeout(() => {
                messageEl.remove();
            }, 5000);
        }
    }
});


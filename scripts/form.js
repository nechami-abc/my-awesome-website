// טיפול בטופס הצטרפות

function validateFormField(field) {
    const value = field.value.trim();

    if (!value) {
        showFieldError(field, "שדה זה נדרש");
        return false;
    }

    if (field.name === "id" && !/^\d{5,9}$/.test(value)) {
        showFieldError(field, "יש להזין 5–9 ספרות");
        return false;
    }

    if (field.name === "name" && !/^[\u0590-\u05FF\s]+$/.test(value)) {
        showFieldError(field, "יש להזין שם בעברית בלבד");
        return false;
    }

    if (field.type === "email") {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            showFieldError(field, "אימייל לא תקין");
            return false;
        }
    }

    if (field.type === "tel") {
        const phoneRegex = /^0[0-9\-\+\(\)]{8,}$/;
        if (!phoneRegex.test(value)) {
            showFieldError(field, "מספר טלפון לא תקין");
            return false;
        }
    }

    if (field.name === "idea" && value.length < 20) {
        showFieldError(field, "הרעיון חייב להיות לפחות 20 תווים");
        return false;
    }

    if (field.tagName === "SELECT" && !value) {
        showFieldError(field, "יש לבחור קטגוריה");
        return false;
    }

    clearFieldError(field);
    return true;
}

function showFieldError(field, message) {
    field.classList.add("error");
    field.setAttribute("aria-invalid", "true");

    let errorElement = field.nextElementSibling;
    if (!errorElement || !errorElement.classList.contains("error-message")) {
        errorElement = document.createElement("span");
        errorElement.className = "error-message";
        field.parentNode.insertBefore(errorElement, field.nextSibling);
    }
    errorElement.textContent = message;
}

function clearFieldError(field) {
    field.classList.remove("error");
    field.setAttribute("aria-invalid", "false");

    const errorElement = field.nextElementSibling;
    if (errorElement && errorElement.classList.contains("error-message")) {
        errorElement.remove();
    }
}

function playWarningSound() {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gain = audioContext.createGain();

        oscillator.connect(gain);
        gain.connect(audioContext.destination);

        oscillator.frequency.value = 400;
        oscillator.type = "sine";
        gain.gain.setValueAtTime(0.3, audioContext.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);

        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.3);
    } catch (error) {
        console.warn("הקול לא הופעל", error);
    }
}

function attachFormValidation() {
    const form = document.querySelector("form");

    if (!form) {
        return;
    }

    const fields = form.querySelectorAll("input, textarea, select");

    fields.forEach(field => {
        field.addEventListener("blur", function() {
            validateFormField(this);
        });

        field.addEventListener("input", function() {
            if (this.classList.contains("error")) {
                clearFieldError(this);
            }
        });
    });

    form.addEventListener("submit", function(e) {
        e.preventDefault();
        handleFormSubmit(this);
    });
}

function handleFormSubmit(form) {
    const fields = form.querySelectorAll("input, textarea, select");
    let isValid = true;

    fields.forEach(field => {
        if (!validateFormField(field)) {
            isValid = false;
            playWarningSound();
        }
    });

    if (isValid) {
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);
        saveFormData(data);
        showSuccessMessage(form);
        form.reset();

        setTimeout(() => {
            window.location.href = "thanks.html";
        }, 1500);
    }
}

function showSuccessMessage(form) {
    const successDiv = document.createElement("div");
    successDiv.className = "success-message";
    successDiv.innerHTML = `
        <h3>✅ תודה על הצטרפותך!</h3>
        <p>נתוני הטופס נשמרו בהצלחה. צוות Patenta יבדוק את הרעיון בהקדם.</p>
    `;

    form.parentNode.insertBefore(successDiv, form);

    setTimeout(() => {
        successDiv.remove();
    }, 5000);
}

function saveFormData(data) {
    const allSubmissions = storage.getItem("formSubmissions", []);
    allSubmissions.push({
        timestamp: new Date().toISOString(),
        data: data
    });
    storage.setItem("formSubmissions", allSubmissions);
}

document.addEventListener("DOMContentLoaded", function() {
    if (window.location.pathname.includes("form")) {
        attachFormValidation();
    }
});

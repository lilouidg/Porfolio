const contactForm = document.querySelector("#contact-form");

if (contactForm) {
  const formStatus = document.querySelector("#form-status");
  const requiredFields = ["name", "email", "subject", "message"];

  function showError(field, message) {
    const errorMessage = document.querySelector("#" + field.id + "-error");

    errorMessage.textContent = message;
    field.setAttribute("aria-invalid", message ? "true" : "false");
  }

  function validateField(field) {
    const value = field.value.trim();

    if (value === "") {
      showError(field, "This field is required.");
      return false;
    }

    if (field.type === "email") {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailPattern.test(value)) {
        showError(field, "Please enter a valid email address.");
        return false;
      }
    }

    showError(field, "");
    return true;
  }

  requiredFields.forEach(function (fieldId) {
    const field = document.querySelector("#" + fieldId);

    field.addEventListener("input", function () {
      validateField(field);
      formStatus.textContent = "";
    });
  });

  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    let formIsValid = true;

    requiredFields.forEach(function (fieldId) {
      const field = document.querySelector("#" + fieldId);

      if (!validateField(field)) {
        formIsValid = false;
      }
    });

    if (!formIsValid) {
      formStatus.textContent = "Please fix the highlighted fields.";
      const firstInvalidField = contactForm.querySelector('[aria-invalid="true"]');
      firstInvalidField.focus();
      return;
    }

    formStatus.textContent =
      "Thank you! Your form passed validation. This demo does not send an email.";
    contactForm.reset();

    requiredFields.forEach(function (fieldId) {
      const field = document.querySelector("#" + fieldId);
      showError(field, "");
    });
  });
}

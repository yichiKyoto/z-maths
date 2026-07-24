import { useState, type FormEvent } from "react";
import FadeInSection from "./FadeInSection";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/mlgqpppq";

export default function ContactForm() {
  const [studentName, setStudentName] = useState("");
  const [parentName, setParentName] = useState("");
  const [parentPhone, setParentPhone] = useState("");
  const [studentPhone, setStudentPhone] = useState("");
  const [additionalInfo, setAdditionalInfo] = useState("");

  const [validationError, setValidationError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  function validate(): boolean {
    const hasAName = studentName.trim() !== "" || parentName.trim() !== "";
    const hasAPhone = parentPhone.trim() !== "" || studentPhone.trim() !== "";

    if (!hasAName && !hasAPhone) {
      setValidationError(
        "Please provide at least one name (student or parent) and at least one phone number."
      );
      return false;
    }
    if (!hasAName) {
      setValidationError("Please provide either the student's or parent's name.");
      return false;
    }
    if (!hasAPhone) {
      setValidationError("Please provide either the parent's or student's phone number.");
      return false;
    }

    setValidationError("");
    return true;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();

    if (!validate()) return;

    setSubmitting(true);
    setError(false);

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: JSON.stringify({
          studentName,
          parentName,
          parentPhone,
          studentPhone,
          additionalInfo,
        }),
      });

      if (res.ok) {
        setSubmitted(true);
      } else {
        setError(true);
      }
    } catch {
      setError(true);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <FadeInSection>
      <section className="contact-form">
        <h2 className="contact-form__heading">Book a lesson</h2>
        <p className="contact-form__subtext">
          Provide at least one name and one phone number so we can reach you.
        </p>

        <form className="contact-form__form" onSubmit={handleSubmit} noValidate>
          <label className="contact-form__field">
            <span>Student Name</span>
            <input
              type="text"
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
            />
          </label>

          <label className="contact-form__field">
            <span>Parent Name</span>
            <input
              type="text"
              value={parentName}
              onChange={(e) => setParentName(e.target.value)}
            />
          </label>

          <label className="contact-form__field">
            <span>Parent Phone Number</span>
            <input
              type="tel"
              value={parentPhone}
              onChange={(e) => setParentPhone(e.target.value)}
            />
          </label>

          <label className="contact-form__field">
            <span>Student Phone Number</span>
            <input
              type="tel"
              value={studentPhone}
              onChange={(e) => setStudentPhone(e.target.value)}
            />
          </label>

          <label className="contact-form__field">
            <span>Additional Information</span>
            <textarea
              value={additionalInfo}
              onChange={(e) => setAdditionalInfo(e.target.value)}
              rows={5}
            />
          </label>

          {validationError && (
            <p className="contact-form__error">{validationError}</p>
          )}

          {error && (
            <p className="contact-form__error">
              Something went wrong — please try again, or email
              ethanycz@gmail.com directly.
            </p>
          )}

          <button type="submit" disabled={submitting || submitted}>
            {submitting ? "Sending..." : submitted ? "Sent" : "Submit"}
          </button>

          {submitted && (
            <p className="contact-form__success">
              Thanks for your interest in Z-Maths. Ethan will call you within
              24 hours to arrange your first free trial lesson.
            </p>
          )}
        </form>
      </section>
    </FadeInSection>
  );
}
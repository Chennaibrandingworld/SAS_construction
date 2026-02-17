// components/common/ContactForm.js
import { useState } from "react";
import Swal from "sweetalert2";

const ContactForm = ({ isCSRForm = false }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    organization: "",
    area_of_interest: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Determine the API endpoint based on form type
      const apiUrl = isCSRForm
        ? "https://sasconstructions.in/api/api/csr-enquiry/"
        : "https://sasconstructions.in/api/api/contact/";

      // Prepare the data to send
      const payload = isCSRForm
        ? {
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            organization: formData.organization,
            area_of_interest: formData.area_of_interest,
            message: formData.message,
          }
        : {
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            message: formData.message,
          };

      // Send the request
      const response = await fetch(apiUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        // Show success alert
        await Swal.fire({
          title: "Success!",
          text: isCSRForm
            ? "Your CSR enquiry has been submitted successfully."
            : "Your message has been sent successfully.",
          icon: "success",
          confirmButtonColor: "#2563eb", // blue-600
        });

        // Reset form
        setFormData({
          name: "",
          email: "",
          phone: "",
          organization: "",
          area_of_interest: "",
          message: "",
        });
      } else {
        throw new Error("Failed to submit form");
      }
    } catch (error) {
      // Show error alert
      await Swal.fire({
        title: "Error!",
        text: "There was a problem submitting your form. Please try again later.",
        icon: "error",
        confirmButtonColor: "#2563eb", // blue-600
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Name*
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Email*
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="phone"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Phone*
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        {isCSRForm && (
          <div>
            <label
              htmlFor="organization"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Organization*
            </label>
            <input
              type="text"
              id="organization"
              name="organization"
              value={formData.organization}
              onChange={handleChange}
              required={isCSRForm}
              className="w-full px-4 py-2 border text-gray-700 border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        )}
      </div>

      {isCSRForm && (
        <div>
          <label
            htmlFor="area_of_interest"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Area of Interest*
          </label>
          <select
            id="area_of_interest"
            name="area_of_interest"
            value={formData.area_of_interest}
            onChange={handleChange}
            required={isCSRForm}
            className="w-full px-4 py-2 border text-gray-700 border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">Select an area</option>
            <option value="Education">Education</option>
            <option value="rural_education">
              Rural & Underprivileged Children&apos;s Education
            </option>
            <option value="digital_literacy">
              Digital Literacy & Skill Development
            </option>
            <option value="infrastructure">
              Infrastructure Development in Schools
            </option>
            <option value="scholarships">
              Scholarship & Learning Support Programs
            </option>
            <option value="other">Other</option>
          </select>
        </div>
      )}

      <div>
        <label
          htmlFor="message"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Message*
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          value={formData.message}
          onChange={handleChange}
          required
          className="w-full px-4 py-2 border text-gray-700 border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
        ></textarea>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-bold py-3 px-4 rounded-lg transition"
      >
        {isSubmitting
          ? "Submitting..."
          : isCSRForm
            ? "Submit Partnership Enquiry"
            : "Send Message"}
      </button>
    </form>
  );
};

export default ContactForm;

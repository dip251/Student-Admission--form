
import React, { useState } from "react";

import ProgressBar from "./components/ProgressBar";
import StudentDetails from "./components/StudentDetails";
import ParentDetails from "./components/ParentDetails";
import AcademicDetails from "./components/AcademicDetails";

const initialData = {
  studentName: "",
  dob: "",
  gender: "",
  email: "",
  parentName: "",
  phone: "",
  address: "",
  school: "",
  previousClass: "",
  applyingFor: "",
};

function App() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState(initialData);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  // Validate current step
  const validateStep = () => {
    let newErrors = {};

    if (step === 1) {
      if (!formData.studentName.trim()) {
        newErrors.studentName = "Student name is required";
      }

      if (!formData.dob) {
        newErrors.dob = "Date of birth is required";
      } else if (
        formData.dob > new Date().toISOString().split("T")[0]
      ) {
        newErrors.dob = "Date of birth cannot be in the future";
      }

      if (!formData.gender) {
        newErrors.gender = "Please select gender";
      }

      if (
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
      ) {
        newErrors.email = "Enter a valid email address";
      }
    }

    if (step === 2) {
      if (!formData.parentName.trim()) {
        newErrors.parentName = "Parent name is required";
      }

      if (!/^[6-9]\d{9}$/.test(formData.phone)) {
        newErrors.phone = "Enter a valid 10-digit mobile number";
      }

      if (!formData.address.trim()) {
        newErrors.address = "Address is required";
      }
    }

    if (step === 3) {
      if (!formData.school.trim()) {
        newErrors.school = "School name is required";
      }

      if (!formData.previousClass) {
        newErrors.previousClass = "Please select previous class";
      }

      if (!formData.applyingFor) {
        newErrors.applyingFor = "Please select admission class";
      }
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Next button
  const handleNext = () => {
    if (validateStep()) {
      setStep((prev) => Math.min(prev + 1, 3));
    }
  };

  // Previous button
  const handlePrevious = () => {
    setErrors({});
    setStep((prev) => Math.max(prev - 1, 1));
  };

  // Submit form
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateStep()) return;

    console.log("Admission Form Data:", formData);

    setSubmitted(true);
  };

  // Reset form
  const handleReset = () => {
    setFormData(initialData);
    setErrors({});
    setStep(1);
    setSubmitted(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-green-100 px-4 py-10">

      <div className="mx-auto max-w-2xl">

        {/* Header */}
        <div className="mb-8 text-center">

          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-700 text-3xl text-white shadow-lg">
            🎓
          </div>

          <h1 className="text-3xl font-bold text-gray-800 sm:text-4xl">
            Student Admission Form
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            ABC College | Academic Year 2026-27
          </p>

        </div>

        {/* Form Card */}
        <div className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-xl sm:p-10">

          {submitted ? (

            // Success Message
            <div className="py-8 text-center">

              <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100 text-4xl text-emerald-700">
                ✓
              </div>

              <h2 className="text-2xl font-bold text-gray-800">
                Admission Submitted!
              </h2>

              <p className="mt-3 text-gray-500">
                Your student admission form has been submitted successfully.
              </p>

              <div className="mt-6 rounded-xl bg-emerald-50 p-5 text-left">

                <h3 className="mb-3 font-bold text-emerald-800">
                  Admission Summary
                </h3>

                <div className="space-y-2 text-sm text-gray-700">
                  <p><strong>Student:</strong> {formData.studentName}</p>
                  <p><strong>Date of Birth:</strong> {formData.dob}</p>
                  <p><strong>Gender:</strong> {formData.gender}</p>
                  <p><strong>Email:</strong> {formData.email}</p>
                  <p><strong>Parent:</strong> {formData.parentName}</p>
                  <p><strong>Phone:</strong> {formData.phone}</p>
                  <p><strong>Address:</strong> {formData.address}</p>
                  <p><strong>School:</strong> {formData.school}</p>
                  <p><strong>Previous Class:</strong> {formData.previousClass}</p>
                  <p><strong>Applying For:</strong> {formData.applyingFor}</p>
                </div>

              </div>

              <button
                type="button"
                onClick={handleReset}
                className="mt-7 rounded-lg bg-emerald-700 px-7 py-3 font-semibold text-white transition hover:bg-emerald-800"
              >
                New Admission
              </button>

            </div>

          ) : (

            <>
              {/* Progress Bar */}
              <ProgressBar step={step} />

              <form onSubmit={handleSubmit} noValidate>

                {step === 1 && (
                  <StudentDetails
                    formData={formData}
                    handleChange={handleChange}
                    errors={errors}
                  />
                )}

                {step === 2 && (
                  <ParentDetails
                    formData={formData}
                    handleChange={handleChange}
                    errors={errors}
                  />
                )}

                {step === 3 && (
                  <>
                    <AcademicDetails
                      formData={formData}
                      handleChange={handleChange}
                      errors={errors}
                    />

                    {/* Review Section */}
                    <div className="mt-8 rounded-xl border border-emerald-100 bg-emerald-50 p-5">

                      <h3 className="mb-4 text-lg font-bold text-emerald-800">
                        Admission Summary
                      </h3>

                      <div className="space-y-3 text-sm text-gray-700">
                        <p><strong>Student Name:</strong> {formData.studentName}</p>
                        <p><strong>Date of Birth:</strong> {formData.dob}</p>
                        <p><strong>Gender:</strong> {formData.gender}</p>
                        <p><strong>Email:</strong> {formData.email}</p>
                        <p><strong>Parent Name:</strong> {formData.parentName}</p>
                        <p><strong>Mobile:</strong> {formData.phone}</p>
                        <p><strong>Address:</strong> {formData.address}</p>
                        <p><strong>Previous School:</strong> {formData.school}</p>
                        <p><strong>Previous Class:</strong> {formData.previousClass}</p>
                        <p><strong>Applying For:</strong> {formData.applyingFor}</p>
                      </div>

                    </div>
                  </>
                )}

                {/* Navigation */}
                <div className="mt-9 flex items-center justify-between gap-4">

                  {step > 1 ? (
                    <button
                      type="button"
                      onClick={handlePrevious}
                      className="rounded-lg border border-gray-300 px-6 py-3 font-semibold text-gray-700 transition hover:bg-gray-100"
                    >
                      ← Previous
                    </button>
                  ) : (
                    <div />
                  )}

                  {step < 3 ? (
                    <button
                      type="button"
                      onClick={handleNext}
                      className="rounded-lg bg-emerald-700 px-7 py-3 font-semibold text-white shadow-md transition hover:bg-emerald-800"
                    >
                      Next →
                    </button>
                  ) : (
                    <button
                      type="submit"
                      className="rounded-lg bg-emerald-700 px-7 py-3 font-semibold text-white shadow-md transition hover:bg-emerald-800"
                    >
                      Submit Admission
                    </button>
                  )}

                </div>

              </form>
            </>
          )}

        </div>

        {/* Footer */}
        <p className="mt-6 text-center text-xs text-gray-500">
          © 2026 ABC College. All rights reserved.
        </p>

      </div>
    </div>
  );
}

export default App;

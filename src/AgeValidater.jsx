import React, { useState } from "react";

function AgeValidater() {
  const [dob, setDob] = useState("");
  const [age, setAge] = useState(null);
  const [isValid, setIsValid] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const calculateAge = (dob) => {
    const birthDate = new Date(dob);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!dob) return;
    const calculatedAge = calculateAge(dob);
    setAge(calculatedAge);
    setIsValid(calculatedAge > 18);
    setSubmitted(true);
  };

  return (
    <div className="age-validater">
      <h2>Age Validator</h2>
      <form onSubmit={handleSubmit}>
        <label className="dob-label">
          Enter your Date of Birth:
          <input
            type="date"
            value={dob}
            onChange={(e) => setDob(e.target.value)}
            required
          />
        </label>
        <button type="submit">Submit</button>
      </form>
      {submitted && (
        <div>
          <p className="your-age-label">Your age: {age}</p>
          <p>
            Status: {" "}
            <span style={{ color: isValid ? "green" : "red" }}>
              {isValid ? "Valid" : "Invalid"}
            </span>
          </p>
        </div>
      )}
    </div>
  );
}

export default AgeValidater;

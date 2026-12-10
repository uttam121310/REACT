
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function SubjectSetup() {
  const [className, setClassName] = useState("");
  const [subjectInput, setSubjectInput] = useState("");
  const [subjects, setSubjects] = useState([]);

  const [showSuccess, setShowSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const navigate = useNavigate();

  function addSubject() {
    const subject = subjectInput.trim();

    if (!subject) {
      alert("Please enter subject name");
      return;
    }

    if (subjects.length >= 10) {
      alert("Maximum 10 subjects allowed");
      return;
    }

    if (
      subjects.some(
        (item) => item.toLowerCase() === subject.toLowerCase()
      )
    ) {
      alert("This subject is already added");
      return;
    }

    setSubjects([...subjects, subject]);
    setSubjectInput("");

    setSuccessMessage(`${subject} added successfully!`);
    setShowSuccess(true);

    setTimeout(() => {
      setShowSuccess(false);
    }, 2500);
  }

  function removeSubject(index) {
    setSubjects(subjects.filter((_, i) => i !== index));
  }

  function handleSubmit() {
    if (!className.trim()) {
      alert("Please enter class name");
      return;
    }

    if (subjects.length < 1) {
      alert("Please add at least one subject");
      return;
    }

    localStorage.setItem("className", className);
    localStorage.setItem("subjects", JSON.stringify(subjects));

    navigate("/calculator");
  }

  return (
    <>
      {showSuccess && (
        <div className="success-popup">
          <div className="success-icon">✓</div>

          <div>
            <h3>Subject Added!</h3>
            <p>{successMessage}</p>
          </div>
        </div>
      )}

      <div className="app-container">
        <div className="calculator-card">
          <div className="header">
            <h1>Student Marks Calculator</h1>
            <p>First, set up your class subjects</p>
          </div>

          <div className="form-section">
            <h2>Class Details</h2>

            <label>Class Name</label>
            <input
              type="text"
              placeholder="Example: Class 10"
              value={className}
              onChange={(e) => setClassName(e.target.value)}
            />

            <h2>Add Your Subjects</h2>

            <label>Subject Name</label>
            <input
              type="text"
              placeholder="Enter subject name"
              value={subjectInput}
              onChange={(e) => setSubjectInput(e.target.value)}
            />

            <button className="calculate-btn" onClick={addSubject}>
              Add Subject
            </button>

            <p>Added Subjects: {subjects.length}/10</p>

            {subjects.map((subject, index) => (
              <div key={index}>
                <span>{index + 1}. {subject}</span>

                <button onClick={() => removeSubject(index)}>
                  Remove
                </button>
              </div>
            ))}

            <button className="calculate-btn" onClick={handleSubmit}>
              Submit & Continue
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default SubjectSetup;


import { useState } from "react";
function App() {

  const [studentName, setStudentName] = useState("");

  const [marks, setMarks] = useState({
    Mathematics: "",
    Science: "",
    English: "",
    Computer: "",
    Hindi: ""
  });

  // Step 8: Result visibility
  const [showResult, setShowResult] = useState(false);

  function handleNameChange(event) {
    setStudentName(event.target.value);
    setShowResult(false);
  }

  function handleMarksChange(event) {
    const { name, value } = event.target;

    setShowResult(false);

    if (value === "") {
      setMarks({
        ...marks,
        [name]: ""
      });
      return;
    }

    const numberValue = Number(value);

    if (numberValue < 0 || numberValue > 100) {
      return;
    }

    setMarks({
      ...marks,
      [name]: value
    });
  }

  // Total Marks
  const totalMarks = Object.values(marks).reduce(
    (total, mark) => total + Number(mark || 0),
    0
  );

  // Percentage
  const percentage = totalMarks / 5;

  // Grade
  const getGrade = () => {
    if (percentage >= 90) return "A+";
    else if (percentage >= 80) return "A";
    else if (percentage >= 70) return "B";
    else if (percentage >= 60) return "C";
    else if (percentage >= 50) return "D";
    else return "F";
  };

  
function getRemarks() {
  if (percentage >= 90) {
    return "Excellent Performance! Keep it up.";
  } 
  else if (percentage >= 80) {
    return "Very Good! Great work.";
  } 
  else if (percentage >= 70) {
    return "Good Performance. Keep improving.";
  } 
  else if (percentage >= 50) {
    return "Average Performance. Work harder.";
  } 
  else {
    return "Needs Improvement. Practice more.";
  }
}


  // Pass or Fail
  const getResult = () => {
    if (Object.values(marks).some(
      mark => mark === "" || Number(mark) < 33
    )) {
      return "Fail";
    }

    return "Pass";
  };

  // Calculate Button
  function calculateResult() {
    if (!studentName.trim()) {
      alert("Please enter student name");
      return;
    }

    if (Object.values(marks).some(mark => mark === "")) {
      alert("Please enter all subject marks");
      return;
    }

    setShowResult(true);
  }

  
function resetCalculator() {
  setStudentName("");

  setMarks({
    Mathematics: "",
    Science: "",
    English: "",
    Computer: "",
    Hindi: ""
  });

  setShowResult(false);
}


  return (
   
  <div className="app-container">

    <div className="calculator-card">

      <div className="header">
        <h1>Student Marks Calculator</h1>
        <p>Manage and calculate student academic performance</p>
      </div>

      <div className="form-section">

        <h2>Student Details</h2>

        <label>Student Name</label>

        <input
          type="text"
          placeholder="Enter student name"
          value={studentName}
          onChange={handleNameChange}
        />

        <h2>Subject Marks</h2>

        <div className="subjects-grid">

          <div>
            <label>Mathematics</label>
            <input
              type="number"
              name="Mathematics"
              placeholder="0 - 100"
              value={marks.Mathematics}
              onChange={handleMarksChange}
            />
          </div>

          <div>
            <label>Science</label>
            <input
              type="number"
              name="Science"
              placeholder="0 - 100"
              value={marks.Science}
              onChange={handleMarksChange}
            />
          </div>

          <div>
            <label>English</label>
            <input
              type="number"
              name="English"
              placeholder="0 - 100"
              value={marks.English}
              onChange={handleMarksChange}
            />
          </div>

          <div>
            <label>Computer</label>
            <input
              type="number"
              name="Computer"
              placeholder="0 - 100"
              value={marks.Computer}
              onChange={handleMarksChange}
            />
          </div>

          <div>
            <label>Hindi</label>
            <input
              type="number"
              name="Hindi"
              placeholder="0 - 100"
              value={marks.Hindi}
              onChange={handleMarksChange}
            />
          </div>

        </div>

        <div className="button-group">

          <button
            className="calculate-btn"
            onClick={calculateResult}
          >
            Calculate Result
          </button>

          <button
            className="reset-btn"
            onClick={resetCalculator}
          >
            Reset
          </button>

        </div>

      </div>

      
{showResult && (
  <div className="result-section">

    <h2>Student Result Dashboard</h2>

    <p className="student-name">
      Student: {studentName}
    </p>

    <div className="result-grid">

      <div className="result-card">
        <h3>Total Marks</h3>
        <p>{totalMarks} / 500</p>
      </div>

      <div className="result-card">
        <h3>Percentage</h3>
        <p>{percentage.toFixed(2)}%</p>
      </div>

      <div className="result-card">
        <h3>Grade</h3>
        <p>{getGrade()}</p>
      </div>

      <div className="result-card">
        <h3>Final Status</h3>
        <p className={getResult() === "Pass" ? "pass" : "fail"}>
          {getResult()}
        </p>
      </div>

    </div>

    
<div className="remarks-section">
  <h3>Teacher's Remarks</h3>
  <p>{getRemarks()}</p>
</div>


     <div className="performance-section">

      <h2>Subject-wise Performance</h2>

      {Object.entries(marks).map(([subject, mark]) => (

        <div className="subject-performance" key={subject}>

          <div className="subject-info">
            <span>{subject}</span>
            <span>{mark} / 100</span>
          </div>

          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${Number(mark)}%` }}
            ></div>
          </div>

        </div>

      ))}

    </div>

  </div>
)}
  </div>

    </div>

)};
export default App;

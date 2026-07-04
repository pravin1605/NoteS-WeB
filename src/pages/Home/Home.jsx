// import "./Home.css";
// import { subjects } from "../../data/notes";
// import Subjectcard from "../../components/subjectcard/Subjectcard";

// function Home() {
//   return (
//     <div className="homeContainer">

//       <div className="heroSection">

//         <h1>My Learning Portal</h1>

//         <p>
//           Java, Spring, Database, JavaScript and React Notes
//         </p>

//       </div>

//       <div className="subjectGrid">

//         {
//           subjects.map((subject) => (
//             <Subjectcard
//               key={subject.id}
//               subject={subject}
//             />
//           ))
//         }

//       </div>

//     </div>
//   );
// }

// export default Home;


import { subjects } from "../../data/notes";
import Subjectcard from "../../components/subjectcard/Subjectcard";
import "./Home.css";

function Home() {

  const totalTopics = subjects.reduce(
    (sum, sub) => sum + (sub.topics?.length || 0), 0
  );

  return (
    <div className="homeContainer">

      {/* Hero */}
      <div className="heroSection">
        <h1>📚NoteS WeB</h1>
        <p>Your personal hub for Java, Spring, React, SQL, and more — all in one place.</p>

        {/* Stats row */}
        <div className="heroStats">
          <div className="heroStat">
            <strong>{subjects.length}</strong>
            <span>Subjects</span>
          </div>
          <div className="heroStat">
            <strong>{totalTopics}</strong>
            <span>Topics</span>
          </div>
          <div className="heroStat">
            <strong>∞</strong>
            <span>To Learn</span>
          </div>
        </div>

        <div className="heroDivider" />
      </div>

      {/* Grid */}
      <p className="sectionLabel">// All Subjects</p>

      <div className="subjectGrid">
        {subjects.map((subject, index) => (
          <Subjectcard key={subject.id} subject={subject} />
        ))}
      </div>

    </div>
  );
}

export default Home;
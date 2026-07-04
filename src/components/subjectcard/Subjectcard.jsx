// import "./Subjectcard.css";
// import { Link } from "react-router-dom";

// function Subjectcard({ subject }) {
//   return (
//     <Link
//       to={`/subject/${subject.name.toLowerCase().replace(/\s+/g, "-")}`}
//       className="cardLink"
//     >
//       <div className="subjectCard">

//         <h2>{subject.icon}</h2>

//         <h3>{subject.name}</h3>

//       </div>
//     </Link>
//   );
// }

// export default Subjectcard;


import "./Subjectcard.css";
import { Link } from "react-router-dom";

function Subjectcard({ subject }) {
  return (
    <Link
      to={`/subject/${subject.name.toLowerCase().replace(/\s+/g, "-")}`}
      className="cardLink"
      aria-label={`Open ${subject.name} notes`}
    >
      <div
        className="subjectCard"
        style={{ "--accent": subject.color || "#6366f1" }}
      >
        {/* Shimmer layer */}
        <div className="cardShimmer" aria-hidden="true" />

        {/* Top accent bar */}
        <div className="cardAccentBar" aria-hidden="true" />

        {/* Content */}
        <div className="cardBody">
          <span className="cardIcon">{subject.icon}</span>
          <h3 className="cardName">{subject.name}</h3>
          {subject.topicCount != null && (
            <p className="cardMeta">{subject.topicCount} topics</p>
          )}
        </div>

        {/* Arrow indicator */}
        <span className="cardArrow" aria-hidden="true">→</span>
      </div>
    </Link>
  );
}

export default Subjectcard;
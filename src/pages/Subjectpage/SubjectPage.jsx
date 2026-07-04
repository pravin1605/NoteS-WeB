import { useParams, Link } from "react-router-dom";
import { subjects } from "../../data/notes";

import "./SubjectPage.css";

function SubjectPage() {

  const { subjectName } = useParams();

  const subject = subjects.find(
    (sub) =>
      sub.name.toLowerCase().replace(/\s+/g, "-") === subjectName
  );

  if (!subject) {
    return (
      <div className="notFound">
        <span>🔍</span>
        <h2>Subject Not Found</h2>
        <p>Check the URL or go back to the home page.</p>
      </div>
    );
  }

  return (
    <div className="subjectContainer">

      {/* Header */}
      <div className="subjectHeader">
        <div className="subjectHeaderMeta">
          <span className="subjectHeaderIcon">{subject.icon}</span>
          <div>
            <h1 className="subjectTitle">{subject.name}</h1>
            <p className="subjectTopicCount">
              {subject.topics.length} topic{subject.topics.length !== 1 ? "s" : ""}
            </p>
          </div>
        </div>
        <div
          className="subjectAccentLine"
          style={{ "--accent": subject.color || "#6366f1" }}
          aria-hidden="true"
        />
      </div>

      {/* Grid */}
      <div className="topicGrid">
        {subject.topics.map((topic, index) => (
          <Link
            key={index}
            to={`/note/${subjectName}/${topic.title}`}
            className="topicLink"
            aria-label={`Open topic: ${topic.title}`}
          >
            <div
              className="topicCard"
              style={{ "--accent": subject.color || "#6366f1" }}
            >
              <div className="topicCardShimmer" aria-hidden="true" />

              <span className="topicIndex">
                {String(index + 1).padStart(2, "0")}
              </span>

              <p className="topicTitle">{topic.title}</p>

              <span className="topicArrow" aria-hidden="true">→</span>
            </div>
          </Link>
        ))}
      </div>

    </div>
  );
}

export default SubjectPage;
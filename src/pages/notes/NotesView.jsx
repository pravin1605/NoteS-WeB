import { Link, useParams } from "react-router-dom";
import { subjects } from "../../data/notes";
import "./NotesView.css";
import { useState } from "react";

function NotesView() {

    const { subjectName, noteName } = useParams();
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [fullView, setFullView] = useState(false);

    const [search, setSearch] = useState("");

    const subject = subjects.find(
        (sub) =>
            sub.name.toLowerCase().replace(/\s+/g, "-") === subjectName
    );

    if (!subject) {
        return <h2>Subject Not Found</h2>;
    }

    const note = subject.topics.find(
        (topic) => topic.title === noteName
    );

    if (!note) {
        return <h2>Note Not Found</h2>;
    }

    const currentIndex = subject.topics.findIndex(
        (topic) => topic.title === noteName
    );

    const previousNote =
        currentIndex > 0
            ? subject.topics[currentIndex - 1]
            : null;

    const nextNote =
        currentIndex < subject.topics.length - 1
            ? subject.topics[currentIndex + 1]
            : null;

    // Search Filter
    const filteredTopics = subject.topics.filter((topic) =>
        topic.title.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className={`notesLayout ${fullView ? "fullscreen" : ""}`}>
            <button
    className="menuBtn"
    onClick={() => setSidebarOpen(!sidebarOpen)}
>
    ☰
</button>

            {/* ================= Sidebar ================= */}

            <div className={`sidebar ${sidebarOpen ? "open" : "closed"}`}>

                <div className="sidebarHeader">

                    <h2>
                        {subject.icon} {subject.name}
                    </h2>

                    <p className="noteCount">
                        📚 {subject.topics.length} Notes
                    </p>

                    <input
                        type="text"
                        className="searchBox"
                        placeholder="🔍 Search Notes..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />

                </div>

                <div className="topicsList">

                    {
                        filteredTopics.map((topic, index) => (

                            <Link
                                key={index}
                                to={`/note/${subjectName}/${topic.title}`}
                                className={
                                    topic.title === noteName
                                        ? "activeLink"
                                        : "topicLink"
                                }
                            >
                                {topic.title}
                            </Link>

                        ))
                    }

                </div>

            </div>

            {/* ================= Content ================= */}

            <div className="contentArea">
                <button
    className="fullBtn"
    onClick={() => setFullView(!fullView)}
    title={fullView ? "Exit Full View" : "Full View"}
>
    {fullView ? "🗗" : "⛶"}
</button>

                <div className="navigationButtons">

                    {
                        previousNote ? (

                            <Link
                                to={`/note/${subjectName}/${previousNote.title}`}
                                className="navBtn"
                            >
                                ← Previous
                            </Link>

                        ) : <div></div>
                    }

                    {
                        nextNote ? (

                            <Link
                                to={`/note/${subjectName}/${nextNote.title}`}
                                className="navBtn"
                            >
                                Next →
                            </Link>

                        ) : <div></div>
                    }

                </div>

                {/* <button
    className="fullBtn"
    onClick={() => setFullView(!fullView)}
>
    {fullView ? "Exit Full View" : "Full View"}
</button> */}

                <iframe
                    src={note.file}
                    title={note.title}
                    className="noteFrame"
                />

            </div>

        </div>
    );
}

export default NotesView;


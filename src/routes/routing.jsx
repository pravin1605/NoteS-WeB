import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home/Home";
import About from "../pages/About/About";
import SubjectPage from "../pages/Subjectpage/SubjectPage";
import NotesView from "../pages/notes/NotesView";

import Login from "../auth/Login";
import ProtectedRoute from "../auth/ProtectrdRoute";

import MainLayout from "../layout/MainLayout";

function Routing() {

    return (

        <Routes>

            {/* ==========================
                    LOGIN
            ========================== */}

            <Route
                path="/login"
                element={<Login />}
            />

            {/* ==========================
                PROTECTED ROUTES
            ========================== */}

            <Route
                element={
                    <ProtectedRoute>

                        <MainLayout />

                    </ProtectedRoute>
                }
            >

                <Route
                    path="/"
                    element={<Home />}
                />

                <Route
                    path="/about"
                    element={<About />}
                />

                <Route
                    path="/subject/:subjectName"
                    element={<SubjectPage />}
                />

                <Route
                    path="/note/:subjectName/:noteName"
                    element={<NotesView />}
                />

            </Route>

        </Routes>

    );

}

export default Routing;
import React from "react";
import {Routes, Route} from "react-router-dom";
import {Home} from "./pages/Home";
import {Login} from "./pages/Login";
import {CreateTask} from "./pages/CreateTask";
import {TaskInfos} from "./pages/TaskInfos";
import {ProtectedRoute} from "./guards/ProtectedRoute";
import {PublicRoute} from "./guards/PublicRoute";
import {Undefined} from "./pages/Undefined";

function App() {
    return (
        <Routes>

            <Route
                path="/"
                element={
                    <ProtectedRoute>
                        <Home/>
                    </ProtectedRoute>
                }
            />
            <Route
                path="/tasks"
                element={
                    <ProtectedRoute>
                        <Home/>
                    </ProtectedRoute>
                }
            />


            <Route
                path="/login"
                element={
                    <PublicRoute>
                        <Login/>
                    </PublicRoute>
                }
            />
            <Route
                path="/tasks/new"
                element={
                    <ProtectedRoute>
                        <CreateTask/>
                    </ProtectedRoute>
                }
            />
            <Route
                path="/tasks/:id"
                element={
                    <ProtectedRoute>
                        <TaskInfos/>
                    </ProtectedRoute>
                }
            />

            <Route
                path="*"
                element={
                    <ProtectedRoute>
                        <Undefined/>
                    </ProtectedRoute>
                }
            />
        </Routes>
    );
}

export default App;
import React, { lazy, Suspense } from "react";
import {Routes, Route} from "react-router-dom";
import {ProtectedRoute} from "./guards/ProtectedRoute";
import {PublicRoute} from "./guards/PublicRoute";
import Layout from "./components/Layout";

const Home = lazy(() => import("./pages/Home").then(module => ({ default: module.Home })));
const Login = lazy(() => import("./pages/Login").then(module => ({ default: module.Login })));
const CreateTask = lazy(() => import("./pages/CreateTask").then(module => ({ default: module.CreateTask })));
const TaskInfos = lazy(() => import("./pages/TaskInfos").then(module => ({ default: module.TaskInfos })));
const CleanStorage = lazy(() => import("./pages/CleanStorage").then(module => ({ default: module.CleanStorage })));
const Undefined = lazy(() => import("./pages/Undefined").then(module => ({ default: module.Undefined })));
const StatistiquesPage = lazy(() => import("./pages/Statistiques"));

function App() {
    return (
        <Suspense fallback={<div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', fontSize: '1.5rem', color: '#666'}}>Chargement...</div>}>
            <Routes>
                <Route element={<Layout />}>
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
                        path="/statistiques"
                        element={
                            <ProtectedRoute>
                                <StatistiquesPage/>
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/clean-storage"
                        element={<CleanStorage/>}
                    />

                    <Route
                        path="*"
                        element={
                            <ProtectedRoute>
                                <Undefined/>
                            </ProtectedRoute>
                        }
                    />
                </Route>
            </Routes>
        </Suspense>
    );
}

export default App;
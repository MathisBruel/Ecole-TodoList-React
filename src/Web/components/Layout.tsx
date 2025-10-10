import React from "react";
import Navbar from "./Navbar";
import { Outlet, useLocation } from "react-router-dom";

const TITLES: Record<string, string> = {
  "/": "Accueil",
  "/login": "Connexion",
  "/tasks": "Tâches",
  "/tasks/new": "Nouvelle tâche",
  "/statistiques": "Statistiques",
  "/clean-storage": "Nettoyer le stockage"
};

const Layout: React.FC = () => {
  const location = useLocation();
  
  let title = TITLES[location.pathname] || "Todolist";
  
  if (location.pathname.startsWith('/tasks/') && location.pathname !== '/tasks/new') {
    title = "Détails de la tâche";
  }
  
  const showBack = location.pathname !== "/" && location.pathname !== "/login";

  return (
    <>
      <Navbar title={title} showBack={showBack} backTo="/" />
      <Outlet />
    </>
  );
};

export default Layout;


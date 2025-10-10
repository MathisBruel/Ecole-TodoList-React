import React from "react";
import { useNavigate, NavLink } from "react-router-dom";
import { getUserToken } from '../../Infra/LocalStorageUserRepo';
import ThemeToggle from './ThemeToggle';

interface NavbarProps {
  title: string;
  showBack?: boolean;
  backTo?: string;
}

const Navbar: React.FC<NavbarProps> = ({ title, showBack = true, backTo = "/" }) => {
  const navigate = useNavigate();

  const userToken = getUserToken();
  const userInfo = userToken 
    ? `${userToken.username} (${userToken.email})`
    : "Non connecté";

  return (
    <nav className="navbar">
      {showBack && (
        <button
          className="navbar-back"
          onClick={() => navigate(backTo)}
        >
          ← Retour
        </button>
      )}
      <span className="navbar-title">{title}</span>
      <div className="navbar-links">
        <NavLink to="/" className={({isActive}) => isActive ? "navbar-link active" : "navbar-link"}>Accueil</NavLink>
        <NavLink to="/tasks/new" className={({isActive}) => isActive ? "navbar-link active" : "navbar-link"}>Ajouter</NavLink>
        <NavLink to="/statistiques" className={({isActive}) => isActive ? "navbar-link active" : "navbar-link"}>Statistiques</NavLink>
        {userToken?.username === 'admin' && (
          <NavLink 
            to="/clean-storage" 
            className={({isActive}) => isActive ? "navbar-link active" : "navbar-link"}
            style={{color: '#ef4444', fontWeight: 600}}
          >
            🧹 Clean
          </NavLink>
        )}
        <NavLink to="/login" className={({isActive}) => isActive ? "navbar-link active" : "navbar-link"}>Connexion</NavLink>
      </div>
      <ThemeToggle />
      <div className="navbar-account">
        {userInfo}
      </div>
    </nav>
  );
};

export default Navbar;

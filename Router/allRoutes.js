import Route from "./Route.js";

// Définit les routes de l'application avec leurs URL, titres, chemins HTML et chemins JS
export const allRoutes = [
    new Route("/", "Accueil", "./pages/home.html"),   
]

// Définit le nom du site web : Route.titre - WebsiteName
export const websiteName = "Vite et Gourmand";
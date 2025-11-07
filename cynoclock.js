/*============================
* Import des modules
*==============================*/
// Principalement express et nos modules à nous 
import express from 'express';
// On importera plus tard le module dogs

/*============================
* Configuration d'express
*==============================*/
// On initialise express
const app = express();

// On peut configurer le port dans une constante
const PORT = 3000;

// ! On indique à express que les contenus CSS, médias et JavaScript Front sont stockés dans le dossier `public` de notre projet
app.use(express.static('public'));

// On déclare qu'express va utiliser le moteur de template EJS
app.set('view engine', 'ejs');
app.set('views', './views');

/*============================
* Définitions des routes
*==============================*/
// Les app.get - on les ajoutera au fur et à mesure

// Route pour la page d'accueil
app.get('/', (req, res) => {
    res.render('home');
});

/*============================
* Lancement du serveur
*==============================*/
// Le listen
app.listen(PORT, () => {
    console.log(`🐕 Serveur CynO'Clock démarré sur le port ${PORT}`);
    console.log(`👉 Rendez-vous sur http://localhost:${PORT}`);
});
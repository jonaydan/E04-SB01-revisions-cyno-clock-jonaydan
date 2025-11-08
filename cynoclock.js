/*============================
* Import des modules
*==============================*/
// Principalement express et nos modules à nous 
import express from 'express';
// On importera plus tard le module dogs
import dogs from './data/dogs.js';
/*============================
* Configuration d'express
*==============================*/
// On initialise express
const app = express();

// On peut configurer le port dans une constante
const PORT = 3001;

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

// Route pour la page des chiots
app.get('/dogs', (req, res) => {
    res.render('dogs', { dogs });
});
// Route pour le détail d'un chiot
app.get('/dogs/:url', (req, res) => {
    const dogUrl = req.params.url;
    const dog = dogs.find(d => d.url === dogUrl);
    if (dog) {
        res.render('dog', { dog });
    } else {
        res.status(404).send('Chiot non trouvé');
    }
});
/*============================
* Lancement du serveur
*==============================*/
// Le listen
app.listen(PORT, () => {
    console.log(`🐕 Serveur CynO'Clock démarré sur le port ${PORT}`);
    console.log(`👉 Rendez-vous sur http://localhost:${PORT}`);
});
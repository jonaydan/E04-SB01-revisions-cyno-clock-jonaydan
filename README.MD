# CynO'Clock

## Présentation

Ah, salut !

C'est toi le nouveau dev Node.js ? Parfait ! On est sur une application qui doit afficher l'histoire incroyable de petits chiots trop mignons !

Tu tombes à pique. Thibault, notre dev Front, vient juste de finir l'intégration. Elle est dispo dans le répertoire `integration` de ce repo GitHub. Il y a trois pages :

- l'acceuil ;
- de quoi lister les chiots ;
- une page de détail.

Le tout avec de fausses données pour que l'on puisse avoir une idée du rendu attendu. Il t'a mis aussi un fichier CSS et des images.

Ton job, maintenant, c'est de te servir de cette intégration et de mettre en place toute la logique qui va bien :

- mise en place des templates ;
- gestion de la navigation ;
- bref, tu connais la musique…

On va travailler ensemble aujourd'hui. Je suis loin d'être un cador comme toi mais en pair-programming on devrait pouvoir sortir quelque chose de top.

Ah, dernier détail avant de commencer : on nous a laissé un module JS avec des données pour que tu puisses mettre tout ça en place rapidement. Regarde, c'est dans le fichier `data/dogs.js` !

Allez, c'est parti !!!

## Étape 1 : mise en place du serveur

 1 - OK, je te conseille de cloner le dépôt et de le transformer en projet Node.js avec NPM. Tu te souviens comment on fait ?
 
<details>

  `npm init -y`  

  Pense aussi à ajouter `"type": "module"` au `package.json` pour utiliser les ESM.

</details>

2 - Parfait, maintenant je pense que tu vas avoir besoin de modules fournis par la communauté.
Un pour mettre en place ton serveur et un autre qui servira pour créer tes templates. Il parait que les devs Node ne jurent que par Express et EJS.

<details> 

  ```
  npm install express
  npm install ejs
  ```

 </details>

 3 - Tu feras attention à ce que ton fichier `package.json` déclare un fichier principal qui ne soit pas un `index.js` ! 
Je me rappelle avoir entendu Hervé, notre DSI, hurler après un dev parce qu'il avait laissé `index.js` en fichier principal.
De ce qu'il m'a dit on gère 132 sites en Node.js et y'en a encore une grosse trentaine avec ce nom de fichier principal.
apparemment les administrateurs systèmes galèrent à identifier les processus à cause de ça. 
Il vaut mieux le renommer. Pourquoi pas `cynoclock.js` le nom du projet, c'est cohérent !

 4 - Bon maintenant qu'on a ce fichier principal faut le remplir. 
Ton prédécesseur m'a laissé ça. Il m'a dit que ça pourrait aider le suivant. 
Bon, je ne pense pas que déclarer les routes tout de suite soit pertinent. 
On va juste faire en sorte que le serveur tourne pour le moment et mettre en place EJS et les fichiers statiques dans Express.

 <details>

```js
/*============================
* Import des modules
*==============================*/
// Principalement express et nos module à nous 

/*============================
* Configuration d'express
*==============================*/
// On initialise express
// On peut configurer le port dans une constante

// ! On indique à express que les contenus CSS, médias et JavaScript Front sont stockés dans le dossier `public` de notre projet



// On déclare qu'express va utiliser le moteur de template EJS

/*============================
* Définitions des routes
*==============================*/
// Les app.get

/*============================
* Lancement du serveur
*==============================*/
// Le listen
```

 </details>

## Étape 2 : développement de la page d'accueil

1 - Si tu ne l'as pas déjà fait, tu devrais commencer par créer le répertoire `views` que demande EJS pour y mettre les templates. Et le dossier `public` pour les fichiers statiques (CSS et Images) histoire que tout soit prêt.

2 - Vu que les fichiers CSS et les images sont statiques, j'imagine qu'on doit pouvoir les dupliquer dans notre répertoire `public` pour qu'Express puisse y accéder. Tu en penses quoi ?

3 - On va essayer de faire pareil avec le code HTML qu'a fourni Thibaut. On va essayer de copier le code de `index.html` et de le mettre dans un fichier `home.ejs` qu'on va créer dans `views`.
On va également aller créer la route `/` dans notre fichier `cynoclock.js` et faire en sorte qu'elle rende le template EJS qu'on vient de créer.

Oh un post-it sur le sol :

<details>

```js
// Pour rendre un fichier ejs, il faut utiliser la fonction render de l'objet res
// Cette fonction prend en paramètre une chaine de caractères qui est le chemin relatif depuis le répertoire views. 
// Si le template est à la racine et se nomme "nom_template.ejs" ça donne : res.render('mon_template');

```

</details>

4 - OK, on y est presque ! Il faut maintenant corriger les liens vers les ressources statiques. 
Oui, maintenant qu'elles sont dans le dossier `public`, on doit pouvoir accéder aux fichiers CSS et aux images comme si on passait par une URL.

<details>

Si mon arborescense de projet resemble à ça 

```
- public
    - css
        - style.css
    - img
        - img.jpg
         ....
- views
    ...
```

le lien pour accéder aux ressoures publiques commence par `/` puis on a un accès directe aux sous répertoires de `public` : 

```
/css/...
/img/...
```

</details>

5 - Parfait, on peut aussi modifier les liens de la barre de navigation.
On sait déjà que l'accueil pointe sur `/`, on peut ensuite imaginer que `Nos chiots` poite vers `/dogs`.

Wooohhhooooo, la première page est prête. On passe aux suivantes !!!!

Quoi ? Tu voudrais qu'on rationnalise le `head` et la barre de menu ? Oui, c'est pas une mauvaise idée vu qu'il est sur toutes les pages.

## Étape 3 : un menu pour les diriger tous !

1 - OK, visiblement on peut créér un sous répertoire au dossier `views`. Je vois sur les forums que beaucoup en créent un qui s'appelle `partials`. 
Je pense qu'on va pas se prendre la tête à jouer les originaux hein ?

2 - Je pense qu'il suffit maintenant de déplacer la portion de code qu'on veut répéter dans un template à part dans le dossier `partials`.

<details>

Il faut donc créer ici un template dans `partials` que tu peux appeler `header.ejs` et y copier, depuis le premier template, le code allant du `DOCTYPE` jusqu'à la fin de la `nav`

</details>

3 - Très bien ! Maitenant, dans notre template principal, on va inclure notre template partiel nouvellement créé tout en supprimant la portion de code dont on a plus besoin. 
Je reviens, je vais me chercher un café. Je te laisse gérer cette partie.

Top !!! Ca fonctionne, bravo !!!!!

**BONUS** : tu peux faire de même avec le footer, même s'il n'y a au final que deux balises à déplacer.

## Étape 4 - on s'occupe des toutous maintenant !

1 - Dans un premier temps, il faut que l'on intègre le module avec les données sur les chiots. Ça ne doit pas être trop éloigné de ce qu'on a fait pour Express.

<details>

Tu peux utiliser le mot-clé `import` pour importer un module maison. Il faut juste faire en sorte de renseigner ensuite le chemin relatif vers le module en question.

</details>

2 - Créons maintenant la route `/dogs` et faisons en sorte qu'elle rende le template.
Oui, je sais on ne l'a pas encore le template, mais c'est pas grave ça. On l'ajoutera après. 
Ah, et il faut penser à lui envoyer le contenu du module `dogs` aussi.

<details>

```js
// La fonction render permet de transmettre des données au template sous la forme d'un objet
res.render('mon_template', { nomDansLeTemplate: maVariableDansLeFichierServeur })

// On l'abrège souvent de manière à ce que le nom dans le template soit le même que celui dans le serveur
res.render('mon_template', { maVariableDansLeFichierServeur })

```

</details>

3 - On peut maintenant créer le template. On va y copier le contenu du fichier `dogs.html` du dossier `integration`.

4 - Ensuite, il faut "nettoyer" un peu le template. On peut commencer par inclure notre template partiel créé à l'étape précédente.

5 - Regarde, il y une `div` avec la classe `cards` (elle contient d'autres `div` qui ont une classe `card`).
J'ai l'impression que chaque `card` représente un chien. Je me demande si on ne peut pas faire un truc de notre tableau de chiots qu'on vient d'envoyer depuis le fichier du serveur ? 

<details>

En effet, EJS permet de mettre en place une boucle `for ( ... of ...)` qui va parcourir une liste et te permettre de générer des bout de code HTML :

```js
...
const menuItems = ['accueil', 'contact', 'mentions légales'];
...
res.render('index.ejs', { menuItems });
```

```ejs
<ul>
    <% for (const menuItem of menuItems) { %>
        <li><%= menuItem %></li>
    <% } %>
<ul>

```

Il n'y a donc plus qu'un élément HTML (dans cet exemple un `<li></li>`) dupliqué autant de fois qu'il y a de données dans la liste.
 
</details>

6 - Top ! Maintenant qu'on arrive à boucler, on n'a plus qu'une seule `div` ayant la classe `card` qui se duplique. Il n'y a plus qu'à remplacer les données à l'interieur.

Euh ... tu sais faire ça toi ?

<details>

Dans l'exemple précédant, on boucle sur un un tableau de chaine de caractères et c'est la syntaxe `<%= menuItem %>` qui nous permet d'afficher le contenu de cette variable

```js
...
const menuItems = ['accueil', 'contact', 'mentions légales'];
...
res.render('index.ejs', { menuItems });
```

```ejs
<ul>
    <% for (const menuItem of menuItems) { %>
        <li><%= menuItem %></li>
    <% } %>
<ul>

```

</details>


Super boulot ! On a bientôt terminé. Je te propose de finir sans moi, je dois filer en réunion avec le client. Bon courage !

## BONUS : Père Toutou, raconte-moi une histoire

Maintenant que tu es arrivé jusqu'ici, tu peux te lancer à l'assaut de la dernière page, celle qui permet de lire l'hitoire du chiot séléctionné.

Attention aux choses suivantes :

- l'URL sera paramêtrée ;
- il faudra trouver le bon chiot dans la liste avant de l'envoyer dans le template ;
- le texte est une liste de paragraphes.

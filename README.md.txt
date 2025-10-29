🚀 DOM Gamification: Memory Game

Introduction

Ce projet implémente un Jeu de Mémoire classique, entièrement développé en JavaScript pur, HTML5 et CSS3. L'objectif est de retrouver toutes les paires de cartes identiques en un minimum de tentatives. Ce travail sert à démontrer la maîtrise de la manipulation dynamique du DOM (Document Object Model) et de la gestion des événements pour créer une interface interactive et ludique.

🧩 Fonctionnalités du Memory Game

Ce jeu respecte l'ensemble des spécifications fonctionnelles pour le jeu de mémoire :
Fonctionnalité	Description	Statut
Génération Dynamique	La grille du jeu (initialement 4x3) est construite et remplie aléatoirement par JavaScript au lancement de la partie.	✅ Réalisé
Cartes Retournables	Chaque carte est retournable via un événement click pour afficher l'élément (image ou icône) qui lui est associé.	✅ Réalisé
Limitation de Clic	L'utilisateur ne peut retourner que deux cartes à la fois. Le plateau est momentanément bloqué pendant la vérification de la paire.	✅ Réalisé
Logique des Paires	Les paires identiques restent visibles (classe match). Les paires incorrectes se retournent automatiquement après un court délai.	✅ Réalisé
Fin de Jeu	Un message de victoire clair s'affiche lorsque toutes les paires ont été retrouvées.	✅ Réalisé

🛠️ Technologies Utilisées

    HTML5 : Structure de base du jeu.

    CSS3 : Mise en page (Grid/Flexbox) et stylisation des cartes et du plateau, incluant des transitions visuelles.

    JavaScript (ES6+) : Logique de jeu (mélange, comparaison, gestion des tours), et manipulation du DOM (classList, addEventListener).

⚙️ Étapes d'Installation et Lancement

Ce projet est une application web statique.

1. Cloner le Dépôt

Ouvrez votre terminal et clonez le dépôt GitHub :
Bash

git clone https://github.com/BOUCHAIB-EL-HAIDI/S2_B1_Memory_Game.git

2. Lancement Local

Pour lancer le Memory Game, ouvrez simplement le fichier index.html dans votre navigateur :

    Faites un clic droit sur index.html.

    Sélectionnez Ouvrir avec (Open With) > [Votre Navigateur Web].

L'initialisation et la génération des cartes se feront automatiquement via le script index.js.
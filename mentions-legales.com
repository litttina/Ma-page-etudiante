
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Mentions légales — Ma Page Étudiante</title>
    <link rel="stylesheet" href="style.css">
</head>

<body>
    <nav class="menu" aria-label="Navigation principale">
        <h2>Ma Page Étudiante ♡</h2>

        <a href="index.html">Accueil</a>
        <a href="librairies.html">Nos librairies</a>
        <a href="carte.html">Carte des librairies</a>
        <a href="coups-de-coeur.html">Nos coups de cœur</a>
        <a href="conseils.html">Conseils pratiques</a>
        <a href="mentions-legales.html" class="actif">Mentions légales</a>
    </nav>

    <main>
        <section class="section active">

            <h1 class="titre-section">Mentions légales</h1>

            <p class="sous-titre">
                Informations concernant le site Ma Page Étudiante
            </p>

            <h2>Éditeur du site</h2>

            <p>
                Ce site est réalisé dans le cadre d'un projet
                pédagogique universitaire, sans activité commerciale.
            </p>

            <p>
                <strong>Responsable de la publication :</strong>
                [Nom et prénom — à compléter]
            </p>

            <p>
                <strong>Contact :</strong>
                [Adresse e-mail — à compléter]
            </p>

            <p>
                <strong>Adresse :</strong>
                [À compléter ou à vérifier selon le statut de l'éditeur]
            </p>

            <h2>Hébergement</h2>

            <p>
                Le site est publié avec GitHub Pages,
                un service de GitHub, Inc.
            </p>

            <p>
                <strong>Hébergeur :</strong>
                GitHub, Inc., 88 Colin P. Kelly Jr. Street,
                San Francisco, CA 94107, États-Unis.
            </p>

            <p>
                <a href="https://pages.github.com/">
                    Site de GitHub Pages
                </a>
            </p>

            <h2>Propriété intellectuelle</h2>

            <p>
                Les textes originaux et la présentation du site
                ont été réalisés dans le cadre du projet pédagogique.
                Les titres des livres, les noms des librairies et
                les marques citées appartiennent à leurs titulaires
                respectifs. Les éventuelles images de couvertures
                doivent être utilisées avec les autorisations
                ou exceptions applicables.
            </p>

            <h2>Données personnelles</h2>

            <p>
                Ce site ne propose actuellement ni formulaire
                de contact ni création de compte.
                Il ne collecte pas directement de données
                personnelles via ces fonctionnalités.
            </p>

            <p>
                La carte utilise Leaflet et les tuiles
                d'OpenStreetMap. Lors de leur chargement,
                des requêtes sont envoyées à des services externes,
                qui peuvent traiter des données techniques,
                comme l'adresse IP.
            </p>

            <p>
                Si des outils de statistiques, des cookies
                non nécessaires ou de nouveaux services sont
                ajoutés, cette rubrique devra être mise à jour
                et les obligations applicables respectées.
            </p>

            <h2>Informations sur les librairies</h2>

            <p>
                Les adresses, horaires, prix et réductions
                sont donnés à titre indicatif.
                Il est conseillé de vérifier ces informations
                auprès des établissements avant toute visite.
            </p>

            <p>
                <em>Dernière mise à jour : novembre 2026.</em>
            </p>

        </section>

        <footer>
            © 2026 Ma Page Étudiante —
            Plus de culture, moins de dépenses !
            <p>
                <a href="mentions-legales.html">Mentions légales</a>
            </p>
        </footer>
    </main>
</body>
</html>

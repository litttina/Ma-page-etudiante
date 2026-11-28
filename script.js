
/* DONNEES DES 10 LIBRAIRIES */

var librairies = [
    {
        nom: "Librairie Delamain",
        adresse: "155 Rue Saint-Honoré, 75001 Paris",
        latitude: 48.8625,
        longitude: 2.3355,
        type: "generaliste",
        categorie: "Librairie généraliste",
        specialisation: "Littérature française, nouveautés, livres anciens et éditions rares.",
        bonsPlans: "Réduction de 5 % via Club Butterfly.",
        horaires: "Lun–sam : 10h–20h ; dim : 13h–19h.",
        telephone: "01 42 61 48 78",
        site: "https://www.delamain.fr/",
        etoiles: 5
    },
    {
        nom: "Librairie de Paris",
        adresse: "7-11 Place de Clichy, 75017 Paris",
        latitude: 48.8837,
        longitude: 2.3276,
        type: "generaliste",
        categorie: "Librairie généraliste",
        specialisation: "Littérature, sciences humaines, essais, jeunesse, BD et mangas.",
        bonsPlans: "Réduction de 5 % via Club Butterfly.",
        horaires: "Lun–sam : 10h–20h ; dim : fermé.",
        telephone: "01 45 22 47 81",
        site: "https://www.librairie-de-paris.fr/",
        etoiles: 4
    },
    {
        nom: "Le Bibliovore Paris 11",
        adresse: "25 Rue de Vaucouleurs, 75011 Paris",
        latitude: 48.8685,
        longitude: 2.3785,
        type: "occasion",
        categorie: "Livres d'occasion",
        specialisation: "Romans, littérature contemporaine, classiques et livres d'occasion.",
        bonsPlans: "3 € le livre ou 10 € les 4.",
        horaires: "Mar et jeu : 14h30–19h30 ; mer et ven : 10h–13h et 14h30–19h30 ; sam : 10h–19h30 ; dim : 14h–18h ; lun : fermé.",
        telephone: "06 66 72 53 21",
        site: "https://www.lebibliovore.fr/",
        etoiles: 5
    },
    {
        nom: "Boulinier",
        adresse: "18 Boulevard Saint-Michel, 75006 Paris",
        latitude: 48.8524,
        longitude: 2.3435,
        type: "occasion",
        categorie: "Livres d'occasion",
        specialisation: "Livres d'occasion, BD, mangas, CD, DVD et vinyles.",
        bonsPlans: "Livres à partir de 0,20 €.",
        horaires: "Lun–sam : 10h–20h ; dim : 13h30–19h30.",
        telephone: "01 43 25 86 02",
        site: "https://www.boulinier.com/",
        etoiles: 5
    },
    {
        nom: "La Maison du Canal",
        adresse: "27 Rue du Château d'Eau, 75010 Paris",
        latitude: 48.8719,
        longitude: 2.3600,
        type: "solidaire",
        categorie: "Librairie solidaire",
        specialisation: "Livres d'occasion issus de dons, littérature et ouvrages variés.",
        bonsPlans: "Prix solidaires et livres parfois gratuits.",
        horaires: "Mar–ven : 12h–19h ; sam : 10h–19h ; dim–lun : fermé.",
        telephone: "09 67 07 08 58",
        site: "https://www.lamaisonducanal.fr/",
        etoiles: 4
    },
    {
        nom: "Emmaüs Campüs Césure",
        adresse: "13 Rue Santeuil, 75005 Paris",
        latitude: 48.8394,
        longitude: 2.3533,
        type: "solidaire",
        categorie: "Boutique solidaire",
        specialisation: "Livres d'occasion, vêtements et objets de seconde main.",
        bonsPlans: "Promotions pour les étudiants et les moins de 30 ans.",
        horaires: "Mer–sam : 12h–18h30.",
        telephone: "Non communiqué",
        site: "https://emmaus-defi.org/boutique-emmaus-cesure/",
        etoiles: 5
    },
    {
        nom: "Re-Read Paris Voltaire",
        adresse: "119 Boulevard Voltaire, 75011 Paris",
        latitude: 48.8580,
        longitude: 2.3800,
        type: "occasion",
        categorie: "Livres d'occasion",
        specialisation: "Romans, classiques, livres en langues étrangères et ouvrages d'occasion.",
        bonsPlans: "Livres à partir de 4 € ; tarifs dégressifs pour plusieurs livres.",
        horaires: "Lun–sam : 10h–19h30 ; dim : fermé.",
        telephone: "01 88 48 05 66",
        site: "https://www.re-read.com/",
        etoiles: 3
    },
    {
        nom: "Book Off Châtelet",
        adresse: "9 Rue Saint-Martin, 75004 Paris",
        latitude: 48.8585,
        longitude: 2.3486,
        type: "occasion",
        categorie: "Livres et mangas d'occasion",
        specialisation: "Mangas, BD, romans, livres en langues étrangères, CD et DVD.",
        bonsPlans: "Livres et mangas à petits prix, promotions selon les arrivages.",
        horaires: "Lun–ven : 11h–19h30 ; sam : 10h–19h30 ; dim : 12h–19h30.",
        telephone: "01 40 29 90 68",
        site: "https://lingonbook.fr/pages/book-off-chatelet",
        etoiles: 4
    },
    {
        nom: "Bouquinerie Oxfam Daguerre",
        adresse: "61 Rue Daguerre, 75014 Paris",
        latitude: 48.8341,
        longitude: 2.3265,
        type: "solidaire",
        categorie: "Librairie solidaire",
        specialisation: "Littérature étrangère, sciences humaines, livres d'art, jeunesse, BD et vinyles.",
        bonsPlans: "Livres d'occasion à prix solidaires.",
        horaires: "Mar–sam : 12h–19h ; dim–lun : fermé.",
        telephone: "01 42 79 83 10",
        site: "https://www.oxfamfrance.org/magasins/bouquinerie-oxfam-paris-daguerre/",
        etoiles: 5
    },
    {
        nom: "Mona Lisait Gambetta",
        adresse: "259 Rue des Pyrénées, 75020 Paris",
        latitude: 48.8680,
        longitude: 2.3985,
        type: "occasion",
        categorie: "Livres à prix réduits",
        specialisation: "Livres neufs à prix réduits, livres d'occasion, ouvrages illustrés et littérature générale.",
        bonsPlans: "Livres à prix réduits et déstockage.",
        horaires: "À confirmer.",
        telephone: "09 87 52 17 04",
        site: "https://monalisait.fr/",
        etoiles: 3
    }
];


/* IMAGE DES ETOILES */

function imageEtoiles(nombre) {

    return `
        <div class="evaluation-librairie">
            <img
                src="images/${nombre} etoiles.png"
                alt="Notre sélection : ${nombre} étoiles sur 5"
                class="etoiles-librairie"
            >
            <span class="evaluation-texte">
                Notre avis : ${nombre}/5
            </span>
        </div>
    `;
}


/* AFFICHER LES LIBRAIRIES */

var liste = document.getElementById('liste-librairies');

function afficherLibrairies(type) {

    if (!liste) {
        return;
    }

    liste.innerHTML = "";

    librairies.forEach(function(librairie) {

        if (type === 'tous' || librairie.type === type) {

            var article = document.createElement('article');
            article.className = 'carte-librairie';

            article.innerHTML = `
                <h3>${librairie.nom}</h3>

                ${imageEtoiles(librairie.etoiles)}

                <span class="etiquette">
                    ${librairie.categorie}
                </span>

                <p>
                    <strong>Adresse :</strong>
                    ${librairie.adresse}
                </p>

                <p>
                    <strong>Spécialisation :</strong>
                    ${librairie.specialisation}
                </p>

                <p class="reduction">
                    <strong>Bons plans :</strong>
                    ${librairie.bonsPlans}
                </p>

                <p>
                    <strong>Horaires :</strong>
                    ${librairie.horaires}
                </p>

                <p>
                    <strong>Téléphone :</strong>
                    ${librairie.telephone}
                </p>

                <a href="${librairie.site}"
                   target="_blank"
                   rel="noopener noreferrer">
                    Site officiel
                </a>
            `;

            liste.appendChild(article);
        }
    });
}

if (liste) {
    afficherLibrairies('tous');
}


/* FILTRER LES LIBRAIRIES */

function filtrer(type, bouton) {

    afficherLibrairies(type);

    var boutons = document.querySelectorAll('.filtres button');

    boutons.forEach(function(element) {
        element.classList.remove('selectionne');
    });

    if (bouton) {
        bouton.classList.add('selectionne');
    }
}


/* CARTE INTERACTIVE LEAFLET */

if (document.getElementById('carte') && typeof L !== 'undefined') {

    var carte = L.map('carte').setView([48.8566, 2.3522], 12);

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors',
        maxZoom: 19
    }).addTo(carte);

    /* Petits points bordeaux */

    var iconeLibrairie = L.divIcon({
        className: '',
        html: '<div class="point-librairie"></div>',
        iconSize: [16, 16],
        iconAnchor: [8, 8]
    });

    /* Ajouter les 10 points */

    librairies.forEach(function(librairie) {

        var contenu = `
            <div class="popup-librairie">

                <h3>${librairie.nom}</h3>

                ${imageEtoiles(librairie.etoiles)}

                <span class="etiquette">
                    ${librairie.categorie}
                </span>

                <p>
                    <strong>Adresse :</strong><br>
                    ${librairie.adresse}
                </p>

                <p>
                    <strong>Spécialisation :</strong><br>
                    ${librairie.specialisation}
                </p>

                <p class="bon-plan">
                    <strong>Bons plans :</strong><br>
                    ${librairie.bonsPlans}
                </p>

                <p>
                    <strong>Horaires :</strong><br>
                    ${librairie.horaires}
                </p>

                <p>
                    <strong>Téléphone :</strong><br>
                    ${librairie.telephone}
                </p>

                <p>
                    <a href="${librairie.site}"
                       target="_blank"
                       rel="noopener noreferrer">
                        Visiter le site officiel
                    </a>
                </p>

            </div>
        `;

        L.marker(
            [librairie.latitude, librairie.longitude],
            {icon: iconeLibrairie}
        )
        .addTo(carte)
        .bindPopup(contenu, {
            maxWidth: 280,
            maxHeight: 350
        });
    });
}


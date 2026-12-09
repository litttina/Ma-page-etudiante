
/* LECTURE DU FICHIER CSV */

function lireCSV(texte) {

    var lignes = texte.replace(/^\uFEFF/, '').trim().split(/\r?\n/);
    var colonnes = lignes[0].split(',');

    return lignes.slice(1).filter(function(ligne) {
        return ligne.trim() !== '';
    }).map(function(ligne) {

        var valeurs = ligne.split(/,(?=(?:[^"]*"[^"]*")*[^"]*$)/);
        var librairie = {};

        colonnes.forEach(function(colonne, index) {
            librairie[colonne.trim()] = valeurs[index]
                .replace(/^"|"$/g, '')
                .replace(/""/g, '"');
        });

        librairie.latitude = Number(librairie.latitude);
        librairie.longitude = Number(librairie.longitude);
        librairie.etoiles = Number(librairie.etoiles);

        return librairie;
    });
}


/* IMAGE DES ETOILES */

function imageEtoiles(librairie) {

    var evaluation = document.createElement('div');
    evaluation.className = 'evaluation-librairie';

    var image = document.createElement('img');
    image.src = 'images/' + librairie.etoiles + '%20etoiles.png';
    image.alt = 'Notre sélection : ' + librairie.etoiles + ' étoiles sur 5';
    image.className = 'etoiles-librairie';

    var texte = document.createElement('span');
    texte.className = 'evaluation-texte';
    texte.textContent = 'Notre avis : ' + librairie.etoiles + '/5';

    evaluation.appendChild(image);
    evaluation.appendChild(texte);

    return evaluation;
}


/* CREATION DES INFORMATIONS DU POPUP */

function ajouterInformation(contenu, titre, valeur, classe) {

    var paragraphe = document.createElement('p');

    if (classe) {
        paragraphe.className = classe;
    }

    var etiquette = document.createElement('strong');
    etiquette.textContent = titre + ' :';

    paragraphe.appendChild(etiquette);
    paragraphe.appendChild(document.createElement('br'));
    paragraphe.appendChild(document.createTextNode(valeur));

    contenu.appendChild(paragraphe);
}


/* CARTE INTERACTIVE LEAFLET */

if (document.getElementById('carte') && typeof L !== 'undefined') {

    /* Initialisation de la carte */

    var carte = L.map('carte').setView([48.8566, 2.3522], 12);


    /* Fond cartographique OpenStreetMap */

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 19
    }).addTo(carte);


    /* Apparence des marqueurs */

    var iconeLibrairie = L.divIcon({
        className: '',
        html: '<div class="point-librairie"></div>',
        iconSize: [16, 16],
        iconAnchor: [8, 8]
    });


    /* Chargement des donnees CSV */

    fetch('librairies.csv')

        .then(function(reponse) {

            if (!reponse.ok) {
                throw new Error('Impossible de charger le fichier CSV.');
            }

            return reponse.text();
        })

        .then(function(texte) {

            var librairies = lireCSV(texte);


            /* Creation des marqueurs */

            librairies.forEach(function(librairie) {

                /* Verification des coordonnees */

                if (!Number.isFinite(librairie.latitude) ||
                    !Number.isFinite(librairie.longitude) ||
                    Math.abs(librairie.latitude) > 90 ||
                    Math.abs(librairie.longitude) > 180) {

                    return;
                }


                /* Creation du popup */

                var contenu = document.createElement('div');
                contenu.className = 'popup-librairie';

                var titre = document.createElement('h3');
                titre.textContent = librairie.nom;
                contenu.appendChild(titre);


                /* Evaluation de la librairie */

                if ([3, 4, 5].includes(librairie.etoiles)) {
                    contenu.appendChild(imageEtoiles(librairie));
                }


                /* Categorie */

                var categorie = document.createElement('span');
                categorie.className = 'etiquette';
                categorie.textContent = librairie.categorie;
                contenu.appendChild(categorie);


                /* Informations documentaires */

                ajouterInformation(
                    contenu,
                    'Adresse',
                    librairie.adresse
                );

                ajouterInformation(
                    contenu,
                    'Spécialisation',
                    librairie.specialisation
                );

                ajouterInformation(
                    contenu,
                    'Bons plans',
                    librairie.bonsPlans,
                    'bon-plan'
                );

                ajouterInformation(
                    contenu,
                    'Horaires',
                    librairie.horaires
                );

                ajouterInformation(
                    contenu,
                    'Téléphone',
                    librairie.telephone
                );


                /* Lien vers le site officiel */

                if (/^https?:\/\//i.test(librairie.site)) {

                    var paragraphe = document.createElement('p');

                    var lien = document.createElement('a');
                    lien.href = librairie.site;
                    lien.target = '_blank';
                    lien.rel = 'noopener noreferrer';
                    lien.textContent = 'Visiter le site officiel';

                    paragraphe.appendChild(lien);
                    contenu.appendChild(paragraphe);
                }


                /* Ajout du marqueur sur la carte */

                L.marker(
                    [librairie.latitude, librairie.longitude],
                    {
                        icon: iconeLibrairie,
                        title: librairie.nom,
                        alt: librairie.nom
                    }
                )
                .addTo(carte)
                .bindPopup(contenu, {
                    maxWidth: 280,
                    maxHeight: 350
                });
            });
        })


        /* Gestion des erreurs de chargement */

        .catch(function(erreur) {

            console.error(erreur);

            var message = document.createElement('p');

            message.className = 'erreur-carte';
            message.setAttribute('role', 'alert');

            message.textContent =
                'Les données des librairies sont temporairement indisponibles.';

            document.getElementById('carte').before(message);
        });
}


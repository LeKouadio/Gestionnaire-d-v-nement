// Sélection des éléments du DOM

const btnAjouter = document.getElementById('add-event-btn');
const inputTitre = document.getElementById('event-title');
const inputDate = document.getElementById('event-date');
const inputLieu = document.getElementById('event-location');
const inputDesc = document.getElementById('event-description');
const listContainer=document.getElementById('events-list');
const evenntCount = document.getElementById('event-count');

// Tableau pour stocker les événements ajoutés
let events= [];

// Fonction pour ajouter un événement
function addEvent() {
    const titre = inputTitre.value.trim();
    const date = inputDate.value;
    const lieu = inputLieu.value.trim();
    const description = inputDesc.value.trim();
    // s'il manque le titre ou la date, on ne fait rien
    if (!titre || !date){
        return;
    }
    //
    const nouvelEvent = {
        id: Date.now(),
        titre: titre,
        date: date,
        lieu: lieu || 'Lieu non précisé',
        description: description
    }

    // Ajouter le nouvel événement au tableau
    events.push(nouvelEvent);

    // Afficher les événements mis à jour
    afficherEvenements();

    // Vider les champs du formulaire
    viderFormulaire();
}
    

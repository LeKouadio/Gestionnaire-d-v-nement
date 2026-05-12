// Sélection des éléments du DOM

const btnAjouter = document.getElementById('add-event-btn');
const inputTitre = document.getElementById('event-title');
const inputDate = document.getElementById('event-date');
const inputLieu = document.getElementById('event-location');
const inputDesc = document.getElementById('event-description');
const listContainer=document.getElementById('events-list');
const eventCount = document.getElementById('event-count');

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
    
// Fonction pour afficher les événements
function afficherEvenements() {
    eventCount.textContent = `(${events.length})`;

    
    if (events.length === 0) {
    listContainer.innerHTML  = `
    <div class="empty-state">
        <div class="icon">📭</div>
        <p>Aucun événement pour le moment.</p>
        <p>Crée ton premier événement !</p>
    </div>
    `;
    return;
}

// Générer le HTML pour chaque événement
listContainer.innerHTML = events.map(event => `
    <div class="event-card">
        <div class="event-info">
        <h3>${event.titre}</h3>
        <div class="event-meta">
        <span>📅 ${formaterDate(event.date)}</span>
        <span>📍${event.lieu}</span> 
        ${event.description 
            ? `<span>📝 ${event.description}</span>` 
            : ''}
        </div>
        </div>
        <button class="btn-delete" onclick="supprimerEvenement(${event.id})">
        🗑️
      </button>
    </div>
`).join('');

}

// Fonction pour supprimer un événement
function supprimerEvenement(id) {
  events = events.filter(event => event.id !== id);
  afficherEvenements();
}
// Fonction pour formater la date en français
function formaterDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString('fr-FR', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}

// Remet le formulaire à zéro après que l'utilisateur ait ajouté un événement
function viderFormulaire() {
  inputTitre.value    = '';
  inputDate.value     = '';
  inputLieu.value     = '';
  inputDesc.value     = '';
  inputTitre.focus(); // Remet le curseur sur le champ titre pour une saisie rapide
}

// Ajouter un écouteur d'événement au bouton "Ajouter"
btnAjouter.addEventListener('click', addEvent);

// Permet d'ajouter un événement en appuyant sur la touche "Entrée" dans le champ titre
inputTitre.addEventListener('keypress', function(e) {
    if(e.key === 'Enter') addEvent();
})
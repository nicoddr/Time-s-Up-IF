let cardsList = [
    // Les sports
    { wordFr: 'le basketball', wordLt: 'Krepšinis', emoji: '🏀' },
    { wordFr: 'le tennis', wordLt: 'Tenisas', emoji: '🎾' },
    { wordFr: 'le volley ball', wordLt: 'Tinklinis', emoji: '🏐' },
    { wordFr: 'le ski', wordLt: 'Slidinėjimas', emoji: '⛷️' },
    { wordFr: 'le hockey', wordLt: 'Ledo ritulys', emoji: '🏒' },
    { wordFr: 'la danse', wordLt: 'Šokis', emoji: '💃' },
    { wordFr: 'la gymnastique', wordLt: 'Gimnastika', emoji: '🤸' },
    { wordFr: 'le vélo', wordLt: 'Dviratis', emoji: '🚲' },
    { wordFr: 'le karaté', wordLt: 'Karatė', emoji: '🥋' },
    { wordFr: 'l’équitation', wordLt: 'Jodinėjimas', emoji: '🏇' },
    // La nourriture
    { wordFr: 'un sandwich', wordLt: 'Sumuštinis', emoji: '🥪' },
    { wordFr: 'un croissant', wordLt: 'Kruasanas', emoji: '🥐' },
    { wordFr: 'une pizza', wordLt: 'Pica', emoji: '🍕' },
    { wordFr: 'une pomme', wordLt: 'Obuolys', emoji: '🍎' },
    { wordFr: 'du chocolat', wordLt: 'Šokoladas', emoji: '🍫' },
    { wordFr: 'un gâteau', wordLt: 'Pyragas', emoji: '🍰' },
    { wordFr: 'une banane', wordLt: 'Bananas', emoji: '🍌' },
    { wordFr: 'du fromage', wordLt: 'Sūris', emoji: '🧀' },
    { wordFr: 'une soupe', wordLt: 'Sriuba', emoji: '🥣' },
    { wordFr: 'un macaron', wordLt: 'Prancūziškas macaron', emoji: '🧁' },
    // Les objets et les vêtements
    { wordFr: 'un téléphone', wordLt: 'Telefonas', emoji: '📱' },
    { wordFr: 'un sac', wordLt: 'Krepšys', emoji: '👜' },
    { wordFr: 'une clé', wordLt: 'Raktas', emoji: '🔑' },
    { wordFr: 'une bouteille', wordLt: 'Butelis', emoji: '🍾' },
    { wordFr: 'un livre', wordLt: 'Knyga', emoji: '📖' },
    { wordFr: 'une chaise', wordLt: 'Kėdė', emoji: '🪑' },
    { wordFr: 'une lampe', wordLt: 'Lempa', emoji: '💡' },
    { wordFr: 'une montre', wordLt: 'Laikrodis', emoji: '⌚' },
    { wordFr: 'un ordinateur', wordLt: 'Kompiuteris', emoji: '💻' },
    { wordFr: 'un parapluie', wordLt: 'Skėtis', emoji: '☂️' },
    { wordFr: 'une robe', wordLt: 'Suknelė', emoji: '👗' },
    { wordFr: 'des gants', wordLt: 'Pirštinės', emoji: '🧤' },
    { wordFr: 'un t-shirt', wordLt: 'Marškinėliai', emoji: '👕' },
    { wordFr: 'un pantalon', wordLt: 'Kelnės', emoji: '👖' },
    { wordFr: 'des chaussures', wordLt: 'Batai', emoji: '👞' },
    // Les verbes
    { wordFr: 'chanter', wordLt: 'Dainuoti', emoji: '🎤' },
    { wordFr: 'écouter', wordLt: 'Klausyti', emoji: '🎧' },
    { wordFr: 'lire', wordLt: 'Skaityti', emoji: '📖' },
    { wordFr: 'nager', wordLt: 'Plaukti', emoji: '🏊' },
    { wordFr: 'courir', wordLt: 'Bėgti', emoji: '🏃' },
    { wordFr: 'cuisiner', wordLt: 'Gaminti', emoji: '👨‍🍳' },
    { wordFr: 'écrire', wordLt: 'Rašyti', emoji: '✍️' },
    { wordFr: 'parler', wordLt: 'Kalbėti', emoji: '🗣️' },
    { wordFr: 'dormir', wordLt: 'Miegoti', emoji: '😴' },
    { wordFr: 'manger', wordLt: 'Valgyti', emoji: '🍽️' },
    { wordFr: 'se maquiller', wordLt: 'Dažytis', emoji: '💄' },
    { wordFr: 'se réveiller', wordLt: 'Pabusti', emoji: '⏰' },
    { wordFr: 'se laver', wordLt: 'Praustis', emoji: '🧼' },
    { wordFr: 'se brosser les cheveux', wordLt: 'Šukuotis', emoji: '💇' },
    { wordFr: 'se brosser les dents', wordLt: 'Valytis dantis', emoji: '🪥' },
    // Les lieux
    { wordFr: 'la maison', wordLt: 'Namas', emoji: '🏠' },
    { wordFr: 'le cinéma', wordLt: 'Kinas', emoji: '🍿' },
    { wordFr: 'l’école', wordLt: 'Mokykla', emoji: '🏫' },
    { wordFr: 'le restaurant', wordLt: 'Restoranas', emoji: '🍽️' },
    { wordFr: 'la plage', wordLt: 'Paplūdimys', emoji: '🏖️' },
    { wordFr: 'la bibliothèque', wordLt: 'Biblioteka', emoji: '📚' },
    { wordFr: 'la montagne', wordLt: 'Kalnas', emoji: '⛰️' },
    { wordFr: 'le supermarché', wordLt: 'Prekybos centras', emoji: '🛒' },
    { wordFr: 'la gare', wordLt: 'Traukinių stotis', emoji: '🚉' },
    { wordFr: 'le parc', wordLt: 'Parkas', emoji: '🏞️' },
    { wordFr: 'la France', wordLt: 'Prancūzija', emoji: '🇫🇷' },
    { wordFr: 'la Norvège', wordLt: 'Norvegija', emoji: '🇳🇴' },
    { wordFr: 'la Tour Eiffel', wordLt: 'Eifelio bokštas', emoji: '🗼' },
    { wordFr: 'le musée', wordLt: 'Muziejus', emoji: '🏛️' },
    { wordFr: 'la banque', wordLt: 'Bankas', emoji: '🏦' },
    // Les professions
    { wordFr: 'un professeur', wordLt: 'Mokytojas', emoji: '👨‍🏫' },
    { wordFr: 'un médecin', wordLt: 'Gydytojas', emoji: '👨‍⚕️' },
    { wordFr: 'un chanteur', wordLt: 'Dainininkas', emoji: '👨‍🎤' },
    { wordFr: 'un footballeur', wordLt: 'Futbolininkas', emoji: '⚽' },
    { wordFr: 'un serveur', wordLt: 'Padavėjas', emoji: '💁‍♂️' },
    { wordFr: 'un boulanger', wordLt: 'Kepėjas', emoji: '🥖' },
    { wordFr: 'un étudiant', wordLt: 'Studentas', emoji: '🎓' },
    { wordFr: 'un acteur', wordLt: 'Aktorius', emoji: '🎭' },
    { wordFr: 'un pilote', wordLt: 'Pilotas', emoji: '👨‍✈️' },
    { wordFr: 'un vendeur', wordLt: 'Pardavėjas', emoji: '🏪' },
    // Les animaux
    { wordFr: 'un chat', wordLt: 'Katė', emoji: '🐈' },
    { wordFr: 'un chien', wordLt: 'Šuo', emoji: '🐕' },
    { wordFr: 'un lion', wordLt: 'Liūtas', emoji: '🦁' },
    { wordFr: 'un cheval', wordLt: 'Arklys', emoji: '🐎' },
    { wordFr: 'une poule', wordLt: 'Višta', emoji: '🐔' },
    { wordFr: 'un poisson', wordLt: 'Žuvis', emoji: '🐟' },
    { wordFr: 'un oiseau', wordLt: 'Paukštis', emoji: '🐦' },
    { wordFr: 'un lapin', wordLt: 'Triušis', emoji: '🐇' },
    { wordFr: 'un crocodile', wordLt: 'Krokodilas', emoji: '🐊' },
    { wordFr: 'un serpent', wordLt: 'Gyvatė', emoji: '🐍' }
];

// DOM Elements
const addCardForm = document.getElementById('addCardForm');
const wordFrInput = document.getElementById('wordFr');
const wordLtInput = document.getElementById('wordLt');
const emojiInput = document.getElementById('emoji');

const csvInput = document.getElementById('csvInput');
const btnImport = document.getElementById('btnImport');

const cardsListUI = document.getElementById('cardsList');
const cardCountUI = document.getElementById('cardCount');
const previewCountUI = document.getElementById('previewCount');

const btnPrint = document.getElementById('btnPrint');
const btnClear = document.getElementById('btnClear');
const printZone = document.getElementById('print-zone');

// Add a single card
addCardForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const wordFr = wordFrInput.value.trim();
    const wordLt = wordLtInput.value.trim();
    let emoji = emojiInput.value.trim();
    
    // Default emoji logic if empty
    if(emoji === "") emoji = "❓";

    if (wordFr && wordLt) {
        cardsList.push({ wordFr, wordLt, emoji });
        wordFrInput.value = '';
        wordLtInput.value = '';
        emojiInput.value = '';
        wordFrInput.focus();
        updateUI();
    }
});

// Add multiple cards via CSV
btnImport.addEventListener('click', () => {
    const csvData = csvInput.value;
    if (!csvData.trim()) return;

    const lines = csvData.split('\n');
    let added = 0;
    
    lines.forEach(line => {
        // Handle comma or tab separated
        let parts = line.split(',');
        if(parts.length < 2) {
             parts = line.split('\t');
        }
        
        if (parts.length >= 2) {
            const wordFr = parts[0].trim();
            const wordLt = parts[1].trim();
            let emoji = parts.length > 2 ? parts[2].trim() : "❓";
            
            if(emoji === "") emoji = "❓";

            if (wordFr && wordLt) {
                cardsList.push({ wordFr, wordLt, emoji });
                added++;
            }
        }
    });

    if (added > 0) {
        csvInput.value = '';
        updateUI();
    } else {
        alert("Aucune carte valide trouvée. Vérifiez le format : Mot,Traduction,Emoji");
    }
});

// Clear all
btnClear.addEventListener('click', () => {
    if (confirm('Voulez-vous vraiment effacer toutes les cartes ?')) {
        cardsList = [];
        updateUI();
    }
});

// Update the User Interface
function updateUI() {
    // Update counts
    cardCountUI.textContent = cardsList.length;
    previewCountUI.textContent = cardsList.length;

    // Toggle Print Button
    btnPrint.disabled = cardsList.length === 0;

    // Render Preview
    cardsListUI.innerHTML = '';
    cardsList.forEach((card, index) => {
        const cardDiv = document.createElement('div');
        cardDiv.className = 'card-preview';
        
        cardDiv.innerHTML = `
            <button class="delete-btn" onclick="deleteCard(${index})">✕</button>
            <img src="Logo IF.png" alt="IF" class="logo">
            <div class="emoji">${card.emoji}</div>
            <div class="word-fr">${card.wordFr}</div>
            <div class="word-lt">${card.wordLt}</div>
        `;
        cardsListUI.appendChild(cardDiv);
    });
}

// Delete a single card
window.deleteCard = function(index) {
    cardsList.splice(index, 1);
    updateUI();
};

// Prepare Print Zone and Trigger Print
btnPrint.addEventListener('click', () => {
    generatePrintPages();
    window.print();
});

// Generate A4 pages mapping 9 cards per page
function generatePrintPages() {
    printZone.innerHTML = ''; // Clear previous print logic
    
    const CARDS_PER_PAGE = 9;
    
    // Group cards by chunks of 9
    for (let i = 0; i < cardsList.length; i += CARDS_PER_PAGE) {
        const chunk = cardsList.slice(i, i + CARDS_PER_PAGE);
        
        // 1. Generate Recto Page for the chunk
        const pageRecto = document.createElement('div');
        pageRecto.className = 'page';
        
        chunk.forEach(card => {
            const cardUI = document.createElement('div');
            cardUI.className = 'print-card recto';
            cardUI.innerHTML = `
                <img src="Logo IF.png" alt="IF" class="logo-corner">
                <div class="emoji">${card.emoji}</div>
                <div class="word-fr">${card.wordFr}</div>
                <div class="word-lt">${card.wordLt}</div>
            `;
            pageRecto.appendChild(cardUI);
        });
        
        // Fill empty slots if chunk length < 9 so grid stays 3x3
        for(let j = chunk.length; j < CARDS_PER_PAGE; j++){
             const emptyCard = document.createElement('div');
             emptyCard.className = 'print-card recto empty';
             pageRecto.appendChild(emptyCard);
        }

        printZone.appendChild(pageRecto);

        // 2. Generate Verso Page for the same chunk
        const pageVerso = document.createElement('div');
        pageVerso.className = 'page';
        
        // The versos are identical for all cards
        for(let j = 0; j < CARDS_PER_PAGE; j++) {
            const cardVersoUI = document.createElement('div');
            // If it corresponds to an empty card on the recto, we can leave it empty to save ink
            if(j >= chunk.length) {
                cardVersoUI.className = 'print-card verso empty';
                // Remove background for empty
                cardVersoUI.style.backgroundColor = 'white';
                cardVersoUI.style.border = '1px dashed #ccc';
            } else {
                cardVersoUI.className = 'print-card verso';
                cardVersoUI.innerHTML = `
                    <div class="logo-center">
                        <img src="Logo IF.png" alt="IF Logo Centered" style="width: 100%; height: auto;">
                    </div>
                `;
            }
            pageVerso.appendChild(cardVersoUI);
        }
        
        printZone.appendChild(pageVerso);
    }
}

// Initialize UI on load
updateUI();

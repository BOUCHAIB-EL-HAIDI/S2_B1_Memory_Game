const cardIcons = [
  { name: 'instagram', iconClass: 'fi fi-brands-instagram' },
  { name: 'facebook', iconClass: 'fi fi-brands-facebook' },
  { name: 'telegram', iconClass: 'fi fi-brands-telegram' },
  { name: 'linkedin', iconClass: 'fi fi-brands-linkedin' },
  { name: 'twitter', iconClass: 'fi fi-brands-twitter' },
  { name: 'youtube', iconClass: 'fi fi-brands-youtube' }
];

let gameCards = [...cardIcons, ...cardIcons]; // duplicate for pairs

// Shuffle cards
function shuffleCards() {
  gameCards.sort(() => Math.random() - 0.5);
}

shuffleCards();

const cardsContainer = document.querySelector('.cards');

let flippedCards = [];
let lockBoard = false;

// Generate cards
function generateCards() {
  cardsContainer.innerHTML = '';

  gameCards.forEach(card => {
    const cardElement = document.createElement('div');
    cardElement.classList.add('card');

    const front = document.createElement('div');
    front.classList.add('front');

    const back = document.createElement('div');
    back.classList.add('back');

    const icon = document.createElement('i');
    icon.className = card.iconClass;

    back.appendChild(icon);
    cardElement.appendChild(front);
    cardElement.appendChild(back);
    cardsContainer.appendChild(cardElement);
  });

  addCardListeners();
}


function addCardListeners() {
  const cards = document.querySelectorAll('.card');

  cards.forEach(card => {
    card.addEventListener('click', () => {
      if (lockBoard) return;
      if (card.classList.contains('flipped')) return;

      card.classList.add('flipped');
      flippedCards.push(card);

      if (flippedCards.length === 2) {
        checkMatch();
      }
    });
  });
}

generateCards();

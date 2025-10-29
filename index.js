


// this for storing my images //
const cardIcons = [
  { name: 'apple', imageSrc: 'assets/apple.png' },
  { name: 'carrot', imageSrc: 'assets/carrot.png' },
  { name: 'duck', imageSrc: 'assets/duck.png' },
  { name: 'flower', imageSrc: 'assets/flower.png' },
  { name: 'star', imageSrc: 'assets/star.png' },
  { name: 'tree', imageSrc: 'assets/tree.png' }
];

// this for duplicating my images //

let gameCards = [...cardIcons, ...cardIcons]; 




// this for for sorting my images randomly  //
function shuffleCards() {
  gameCards.sort(() => Math.random() - 0.5);
}

shuffleCards();

const cardsContainer = document.querySelector('.cards');

let flippedCards = [];
let lockBoard = false;

const victoryEl = document.getElementById('victory');



// this for generating my cards //

function generateCards() {
  cardsContainer.innerHTML = '';

  gameCards.forEach(card => {
    const cardElement = document.createElement('div');
    cardElement.classList.add('card');

    const front = document.createElement('div');
    front.classList.add('front');

    const back = document.createElement('div');
    back.classList.add('back');

    const image = document.createElement('img');
    image.src = card.imageSrc;
    image.alt = card.name ;
    image.classList.add('icon-image');

    back.appendChild(image);
    cardElement.appendChild(front);
    cardElement.appendChild(back);

    cardElement.dataset.name = card.name ;
    cardsContainer.appendChild(cardElement);
  });

  addCardListeners();
}




// this for adding event listener on every card //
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



// this for checking if my cards are identical or not //
  function checkMatch(){

   const [card1, card2] = flippedCards ;

   const icon1 = card1.dataset.name;
   const icon2 = card2.dataset.name ;

   if(icon1 === icon2){

    flippedCards = [];

   }else {
     
    lockBoard = true ;
    setTimeout(()=>
    {
        card1.classList.remove('flipped');
        card2.classList.remove('flipped');

        flippedCards = [];

        lockBoard = false;

    }, 900);


   }

   checkGameEnd();

  }





generateCards();





// this for victory message at the end of my game  //
function checkGameEnd() {
   const allFlipped = document.querySelectorAll('.card.flipped').length === gameCards.length;
  if (allFlipped) {
    victoryEl.classList.remove('hidden');
    setTimeout(() => {
      victoryEl.classList.add('hidden');
    }, 3000); 
  }
}

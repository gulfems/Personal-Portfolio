const toggle = document.getElementById('tema-toggle');
const hero = document.querySelector('.hero');
const cards = document.querySelectorAll('.card');

function updateCards(isLight){
  cards.forEach(card =>{
  const img = card.querySelector('img');
  const light = card.getAttribute('data-light');
  const dark = card.getAttribute('data-dark');

  if(isLight === true){
    img.src = light;
  }else{
    img.src = dark;
  }
  });
}

toggle.addEventListener('change',() => {
  if(toggle.checked){
   document.body.classList.add('light-theme');
   hero.style.backgroundImage = "url('darkthemeherolight.png')";
    updateCards(true);
  }else{
   document.body.classList.remove('light-theme');
   hero.style.backgroundImage = "url('darkthemehero.png')";
    updateCards(false);
}
});




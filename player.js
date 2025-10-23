const player = new Audio();
//skapar en ny Audio objekt för att spela upp ljudfiler.

let currentPlayingElement = null;
//håller koll på vilket element som för närvarande spelar

let currentPlayingUrl = null;
//håller koll på vilken URL som spelas (överlever sidbyten)

export function play(element) {
  //exporterar play funktionen så att den kan användas i andra moduler, t.ex. aviator.js

  const url = element.dataset.file;
  //hämtar ljudfilens URL från data-file attributet i det klickade elementet.

  // Om det redan spelas något OCH det är samma element - pausa
  if (currentPlayingElement === element && !player.paused) {
    player.pause();
    element.textContent = "play_arrow";
    currentPlayingElement = null;
    currentPlayingUrl = null;
    return;
  }

  // Återställ föregående play-ikon (om det finns någon)
  if (currentPlayingElement && currentPlayingElement !== element) {
    currentPlayingElement.textContent = "play_arrow";
  }

  // Spela ny fil
  player.src = url;
  player.play();
  element.textContent = "pause";
  currentPlayingElement = element;
  currentPlayingUrl = url;

  // Lyssna på när låten är slut
  player.onended = function () {
    if (currentPlayingElement) {
      currentPlayingElement.textContent = "play_arrow";
      currentPlayingElement = null;
      currentPlayingUrl = null;
    }
  };
}

// Funktion som körs när en ny sida laddas för att återställa ikoner
export function updatePageIcons() {
  if (currentPlayingUrl) {
    // Hitta elementet som spelar den aktuella URL:en
    const playingElement = document.querySelector(`[data-file="${currentPlayingUrl}"]`);
    if (playingElement) {
      playingElement.textContent = player.paused ? "play_arrow" : "pause";
      currentPlayingElement = playingElement;
    }
  }
}
const player = new Audio();  //skapar en ny Audio objekt för att spela upp ljudfiler.
let playing = false; //spårar om ljud spelas upp eller inte.

export function play(element) { //exporterar play funktionen så att den kan användas i andra moduler, t.ex. aviator.js
  const url = element.dataset.file; //hämtar ljudfilens URL från data-file attributet i det klickade elementet.

  if (!playing) { //om inget ljud spelas upp för tillfället
    
    player.src = url; //sätter ljudkällan till den valda filens URL.
    player.play();  //startar uppspelningen av ljudfilen.
    playing = true; //uppdaterar playing variabeln till true.
    element.textContent = "pause";      //ändrar ikonen till paus enligt google icons

  } else {
    
    player.pause(); //pausar uppspelningen av ljudfilen.
    playing = false;  //uppdaterar playing variabeln till false.
    element.textContent = "play_arrow"; //ändrar ikonen till play enligt google icons

  }
  
}
const player = new Audio();
let playing = false;

export function play(element) {
  const url = element.dataset.file;

  if(!playing){
    player.src = url;
    player.play();
    playing = true;
    element.textContent = "pause";      //ändrar ikonen till paus enligt google icons
  }else{
    player.pause();
    playing = false;
    element.textContent = "play_arrow"; //ändrar ikonen till play enligt google icons
  }
  
}
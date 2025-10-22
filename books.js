

export async function bookMenu() 
{

  const response = await fetch('/data/books.json'); //fetch anropar en resurs (här books.json) och returnerar ett löfte (promise) om filen finns. Hämtar filen.
  const books = await response.json();               //väntar på att fetch löftet ska lösas och konverterar sedan svaret till JSON-format.

  console.log(books);

  //Skapa en meny av böcker som finns i json filen

  let html = '';

  for(let book of books){ //loopar igenom varje bok i books arrayen
    
    html += `<a href="${book.link}">${book.title} by ${book.author}</a>`;
    //skapar en länk för varje bok med titel och författare, och lägger till den i html strängen.
  
  }

  return html; //returnerar den genererade HTML koden för bokmenyn.
}



export async function bookMenu() 
{

  const response = await fetch('/data/books.json'); //fetch anropar en resurs (här books.json) och returnerar ett löfte (promise) om filen finns. Hämtar filen.
  const books = await response.json();               //väntar på att fetch löftet ska lösas och konverterar sedan svaret till JSON-format.

  console.log(books);

  //Skapa en meny av böcker som finns i json filen

  let html = '';

  for(let book of books){
    
    html += `<a href="${book.link}">${book.title} by ${book.author}</a>`;
  
  }

  return html;
}

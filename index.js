const myLibrary=[]

function Book(title,author,pages,status){
    this.title=title;
    this.pages=pages;
    this.status=status;
    this.author=author;
    this.id=crypto.randomUUID();
    this.toggleStatus=function(){
        this.status=!this.status;
    }
}
document.body.querySelector('.submit').addEventListener('click',(event)=>{
    event.preventDefault();
    const title = document.getElementById('title').value;
  const author = document.getElementById('author').value;
  const pages = document.getElementById('pages').value;
  let hasRead = document.getElementById('status').value;
  if(hasRead==="true")hasRead=true;
  else hasRead=false;
  addBookToLibrary(title,author,pages,hasRead);
  displayBooks();
})
function addBookToLibrary(name,ath,p,stat){
    const newBook=new Book(name,ath,p,stat);
    myLibrary.push(newBook);
}
addBookToLibrary("The Hobbit","JRR Tolkien",295,true);
addBookToLibrary("Game of Thrones","RR Martin",789,false);
const maindiv=document.body.querySelector('.lib');
const removeBook=function(event){
    const bookdiv=event.target.closest('.book');
    const bookId=bookdiv.getAttribute('id');
    const index=myLibrary.findIndex(b=>b.id===bookId);
    if(index!=-1)myLibrary.splice(index,1);
    displayBooks();
}
const toggle=function(event){
    const bookdiv=event.target.closest('.book');
    const bookId=bookdiv.getAttribute('id');
    const book=myLibrary.find(b=>b.id===bookId);
    if(book)book.toggleStatus();
    displayBooks();
}
function displayBooks(){
    maindiv.innerHTML='';
    const libdiv=document.createElement("div");
    myLibrary.forEach(element => {
        const bookdiv=document.createElement("div");
        bookdiv.setAttribute("class","book");
        bookdiv.setAttribute("id",element.id);
        let statusText;
        if(element.status)statusText="read";
        else statusText="not read";
        bookdiv.innerHTML=`
        <h4>${element.title}</h4>
        <p>Author: ${element.author}</p>
        <p>pages: ${element.pages}</p>
        <p> Status :${statusText} <Button class="Toggle button">Toggle status</Button> </p>
        <Button class= "Remove button">Remove</Button>
        `
        libdiv.appendChild(bookdiv);
    });
    maindiv.appendChild(libdiv);
    document.querySelectorAll(".Remove").forEach(element=>{
    element.addEventListener('click',removeBook)
})
document.querySelectorAll('.Toggle').forEach(element=>{
    element.addEventListener('click',toggle)
})
}
displayBooks();




console.log("Hello")
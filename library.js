class LibraryItem{
    constructor(title , id , isAvailable = true){
        this.title = title;
        this.id = id;
        this.isAvailable = isAvailable;
    }

    checkOut(){
        if(!this.isAvailable){
            return `${this.title} has already been checked out and is not available for checkout.`;
        }
         this.isAvailable = false;
         return `${this.title} has been checked out successfully.`;
    }

    returnItem(){
        this.isAvailable = true;
        return `${this.title} is getting returned.`;
    }
}

class Book extends LibraryItem{
    constructor(title , id , isAvailable , author , genre){
        super(title , id , isAvailable);
        this.author = author;
        this.genre = genre;
    }
    readingBook(){
        return `Reading ${this.title} by ${this.author}`;
    }
}

class DVD extends LibraryItem{
    constructor(title , id , isAvailable , director , duration){
        super(title , id , isAvailable);
        this.director = director;
        this.duration = duration;
    }
    playDVD(){
        return `Playing ${this.title} directed by ${this.director}`;
    }
}

class Magazine extends LibraryItem{
    constructor(title , id , isAvailable , issueNumber , publisher){
        super(title , id , isAvailable);
        this.issueNumber = issueNumber;
        this.publisher = publisher;
    }
    openMagazine() {
        return `Opening ${this.title} published by ${this.publisher}`;
    }
}

let myBook = new Book("Octopus Rhyme", 5678, true, "Henry", "Knowledge");
let myDVD = new DVD("Titanic" , 4567 , true , "George" , 120);
let myMagazine = new Magazine("Deccan" , 345 , false , 21345 , "Hartford INC");

console.log(myBook);
console.log(myBook.readingBook());
console.log(myBook.checkOut());
console.log(myBook.returnItem());

console.log(myDVD);
console.log(myDVD.playDVD());
console.log(myDVD.checkOut());

console.log(myMagazine);
console.log(myMagazine.openMagazine());
console.log(myMagazine.checkOut());
console.log(myMagazine.returnItem());



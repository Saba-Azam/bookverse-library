// ===============================
// BOOK DATA
// ===============================

const books = [


{
    id:0,
title:"Diary of a Wimpy Kid",
author:"Jeff Kinney",
category:"Funny Books",
image:"https://images-na.ssl-images-amazon.com/images/I/81t2CVWEsUL.jpg",
lesson:"Be yourself and learn from everyday mistakes.",
description:"A funny story about Greg Heffley and his hilarious school life."
},

{
    id:1,
title:"Charlie and the Chocolate Factory",
author:"Roald Dahl",
category:"Funny Books",
image:"https://covers.openlibrary.org/b/isbn/9780142410318-L.jpg",
lesson:"Kindness, honesty and humility are rewarded.",
description:"Charlie wins a golden ticket and visits the magical chocolate factory of Willy Wonka."
},

{
    id:2,
title:"The Hound of the Baskervilles",
author:"Arthur Conan Doyle",
category:"Detective",
image:"https://covers.openlibrary.org/b/isbn/9780451528018-L.jpg",
lesson:"Logic and courage overcome fear.",
description:"Sherlock Holmes investigates the mysterious legend of a terrifying hound."
},

{
    id:3,
title:"The Adventures of Sherlock Holmes",
author:"Arthur Conan Doyle",
category:"Detective",
image:"https://images-na.ssl-images-amazon.com/images/I/81OthjkJBuL.jpg",
lesson:"Observation and logic solve difficult problems.",
description:"A collection of brilliant detective stories featuring Sherlock Holmes."
},

{
    id:4,
title:"Wonder",
author:"R. J. Palacio",
category:"Heartwarming",
image:"https://images-na.ssl-images-amazon.com/images/I/81WojUxbbFL.jpg",
lesson:"Choose kindness whenever possible.",
description:"An inspiring story about courage, friendship and acceptance."
},

{
    id:5,
title:"The Little Prince",
author:"Antoine de Saint-Exupéry",
category:"Heartwarming",
image:"https://images-na.ssl-images-amazon.com/images/I/71tbalAHYCL.jpg",
lesson:"What is essential is invisible to the eye.",
description:"A timeless story about love, friendship and imagination."
},

{
    id:6,
title:"Atomic Habits",
author:"James Clear",
category:"Self Improvement",
image:"https://images-na.ssl-images-amazon.com/images/I/91bYsX41DVL.jpg",
lesson:"Small habits lead to big success.",
description:"Learn how tiny daily improvements create remarkable results."
},

{
    id:7,
title:"The 7 Habits of Highly Effective People",
author:"Stephen R. Covey",
category:"Self Improvement",
image:"https://images-na.ssl-images-amazon.com/images/I/81eB+7+CkUL.jpg",
lesson:"Success begins with good habits.",
description:"A practical guide to personal and professional effectiveness."
},

{
    id:8,
title:"Thinking, Fast and Slow",
author:"Daniel Kahneman",
category:"Psychology",
image:"https://images-na.ssl-images-amazon.com/images/I/81wgcld4wxL.jpg",
lesson:"Understand how your mind makes decisions.",
description:"Explains the two systems that drive the way we think."
},

{id:9,
title:"The Psychology of Money",
author:"Morgan Housel",
category:"Psychology",
image:"https://images-na.ssl-images-amazon.com/images/I/71g2ednj0JL.jpg",
lesson:"Managing money is more about behavior than intelligence.",
description:"Timeless lessons about wealth, investing and financial decisions."
},

{
    id:10,
title:"Rich Dad Poor Dad",
author:"Robert Kiyosaki",
category:"Business",
image:"https://images-na.ssl-images-amazon.com/images/I/81bsw6fnUiL.jpg",
lesson:"Make money work for you.",
description:"One of the world's best-selling personal finance books."
},

{
    id:11,
title:"The Lean Startup",
author:"Eric Ries",
category:"Business",
image:"https://images-na.ssl-images-amazon.com/images/I/81-QB7nDh4L.jpg",
lesson:"Build, test and improve continuously.",
description:"A modern guide for entrepreneurs and startups."
},

{
    id:12,
title:"The Selfish Gene",
author:"Richard Dawkins",
category:"Science",
image:"https://covers.openlibrary.org/b/isbn/9780199291151-L.jpg",
lesson:"Understanding evolution helps us understand life.",
description:"A classic book explaining evolution and genetics in an engaging way."
},
{
    id:13,
title:"The Magic of Reality",
author:"Richard Dawkins",
category:"Science",
image:"https://covers.openlibrary.org/b/isbn/9781451675047-L.jpg",
lesson:"Science helps us understand the real world.",
description:"An easy-to-read science book answering fascinating questions about the universe."
},

];

// ===============================
// SHOW BOOKS
// ===============================

const bookContainer = document.getElementById("bookContainer");

function displayBooks(bookList){

    bookContainer.innerHTML = "";

    for(let i=0; i<bookList.length; i++){

        bookContainer.innerHTML += `

        <div class="book-card">

            <img src="${bookList[i].image}" alt="Book">

            <div class="book-info">

                <h3>${bookList[i].title}</h3>

                <p><strong>Author:</strong> ${bookList[i].author}</p>

                <p class="category">${bookList[i].category}</p>

                <button class="read-btn"
                onclick="showBook(${bookList[i].id})">

                Read More

                </button>

            </div>

        </div>

        `;

    }

}

displayBooks(books);


// ===============================
// SEARCH BOOK
// ===============================

const search = document.getElementById("search");

search.addEventListener("keyup", function(){

    let text = search.value.toLowerCase();

    let result = [];

    for(let i=0; i<books.length; i++){

        if(
            books[i].title.toLowerCase().includes(text)
            ||
            books[i].author.toLowerCase().includes(text)
        ){

            result.push(books[i]);

        }

    }

    displayBooks(result);

});
// ===============================
// CATEGORY FILTER
// ===============================

const filters = document.querySelectorAll(".filter");

for(let i = 0; i < filters.length; i++){

    filters[i].addEventListener("click", function(){

        for(let j = 0; j < filters.length; j++){
            filters[j].classList.remove("active");
        }

        this.classList.add("active");

        let category = this.dataset.category;

        if(category == "All"){

            displayBooks(books);

        }

        else{

            let filteredBooks = [];

            for(let k = 0; k < books.length; k++){

                if(books[k].category == category){

                    filteredBooks.push(books[k]);

                }

            }

            displayBooks(filteredBooks);

        }

    });

}


// ===============================
// READ MORE MODAL
// ===============================

const modal = document.getElementById("bookModal");

const modalImage = document.getElementById("modalImage");

const modalTitle = document.getElementById("modalTitle");

const modalAuthor = document.getElementById("modalAuthor");

const modalCategory = document.getElementById("modalCategory");

const modalDescription = document.getElementById("modalDescription");

const modalLesson = document.getElementById("modalLesson");

const closeBtn = document.querySelector(".close");


function showBook(index){

    modal.style.display = "flex";

    modalImage.src = books[index].image;

    modalTitle.innerHTML = books[index].title;

    modalAuthor.innerHTML = "Author: " + books[index].author;

    modalCategory.innerHTML = "Category: " + books[index].category;

    modalDescription.innerHTML = books[index].description;

    modalLesson.innerHTML =
    "<strong>Life Lesson:</strong><br>" +
    books[index].lesson;

}


closeBtn.addEventListener("click", function(){

    modal.style.display = "none";

});


window.addEventListener("click", function(e){

    if(e.target == modal){

        modal.style.display = "none";

    }

});


// ===============================
// DARK MODE
// ===============================

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function(){

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){

        themeBtn.innerHTML = "☀️";

    }

    else{

        themeBtn.innerHTML = "🌙";

    }

});


// ===============================
// RECOMMEND RANDOM BOOK
// ===============================

const recommendBtn = document.getElementById("recommendBtn");

recommendBtn.addEventListener("click", function(){

    let random = Math.floor(Math.random() * books.length);

    showBook(random);
});
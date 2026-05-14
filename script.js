fetch("http://localhost:8080/books")
.then(response => response.json())
.then(data => {

    let output = "";

    data.forEach(book => {

        output += `
            <div class="book">
                <h2>${book.title}</h2>
                <p>Author: ${book.author}</p>
                <p>Price: ₹${book.price}</p>
            </div>
        `;
    });

    document.getElementById("bookList").innerHTML = output;
});
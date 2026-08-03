let cart=JSON.parse(localStorage.getItem("Cart")) || [];
let container = document.getElementById("container");
function showMovies(){
    container.innerHTML = "";

    if (cart.length == 0){
        container.innerHTML = "<h2>Cart is Empty</h2>";
        return;
    }
    cart.forEach((movie, index)=>{
        let card = document.createElement("div");
        card.className = "movie";

        let img = document.createElement("img");
        img.src = movie.movieImage;

        let name = document.createElement("h3");
        name.innerText = movie.movieName;

        let age = document.createElement("p");
        age.innerText = movie.ageLimit;

        let price = document.createElement("p");
        price.innerText = movie.price;

       let removeBtn = document.createElement("button");
       removeBtn.innerText = "Remove";

         removeBtn.addEventListener("click", ()=>{
            cart.splice(index, 1);
            localStorage.setItem("Cart", JSON.stringify(cart));
            showMovies();
        });

        card.append(img, name, age, price, removeBtn);
        container.append(card);
    });
}
showMovies();
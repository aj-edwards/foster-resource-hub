function filterSelection(category) {
    // 1. Find every element on the page with the class "card"
    var cards = document.getElementsByClassName("card");

    // 2. Loop through every single card
    for (var i = 0; i < cards.length; i++) {
        
        // If the category is 'all', show the card
        if (category === "all") {
            cards[i].style.display = "block";
        } 
        // If the card has the category class we clicked, show it
        else if (cards[i].classList.contains(category)) {
            cards[i].style.display = "block";
        } 
        // Otherwise, hide the card!
        else {
            cards[i].style.display = "none";
        }
    }
}
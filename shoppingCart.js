function shoppingCart(cart) {
    let total = 0;
    let discount = 0

    const cart = [
        { name: "Arsenal cap", price: 20, quantity: 2 },   
        { name: "Arsenal Mug", price: 25, quantity: 1 },  
        { name: "Arsenal Jersey", price: 5, quantity: 4 }
    ];

    for (let i = 0; i < cart.length; i++) {
         total += cart[i].price * cart[i].quantity;
    }

    if (total > 100) {
        discount = (total * 10)/100;
    }

    return discount;
}


console.log(shoppingCart());

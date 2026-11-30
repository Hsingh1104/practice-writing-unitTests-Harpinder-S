function addItem(cart, item, quantity){
    if (quantity <= 0){
        return;
    }

    cart[item] = quantity;
}

function removeItem(cart, item){
    delete cart[item];
}

function getTotalItems(cart){
    let total = 0;

    for (let item in cart){
        total += cart[item];
    }

    return total;
}

module.exports = {
    addItem,
    removeItem,
    getTotalItems
};
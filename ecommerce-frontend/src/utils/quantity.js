export function quantity(cart) {
    let totalQuantity = 0;

    cart.forEach((cartItem) => {
        totalQuantity += cartItem.quantity;
    })
    
    return totalQuantity;
}
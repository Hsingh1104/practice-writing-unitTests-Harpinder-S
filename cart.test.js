const cart = require('./cart.js');

describe("addItem", function(){

    test("adds an item to the cart", function(){
        let items = {};
        cart.addItem(items, "apple", 5);
        expect(items.apple).toBe(5);
    });

    test("does not add negative quantities", function(){
        let items = {};
        cart.addItem(items, "apple", -5);
        expect(items).toEqual({});
    });

    test("does not add a quantity of zero", function(){
        let items = {};
        cart.addItem(items, "apple", 0);
        expect(items).toEqual({});
    });
});

describe("removeItem", function(){

    test("removes an existing item", function(){
        let items = {apple: 5, banana: 3};
        cart.removeItem(items, "apple");
        expect(items).toEqual({banana: 3});
    });

    test("removes an item that does not exist", function(){
        let items = {apple: 5};
        cart.removeItem(items, "banana");
        expect(items).toEqual({apple: 5});
    });

    test("removes the last item", function(){
        let items = {apple: 5};
        cart.removeItem(items, "apple");
        expect(items).toEqual({});
    });
});

describe("getTotalItems", function(){

    test("returns the total quantity", function(){
        let items = {apple: 5, banana: 3};
        expect(cart.getTotalItems(items)).toBe(8);
    });

    test("returns zero for an empty cart", function(){
        let items = {};
        expect(cart.getTotalItems(items)).toBe(0);
    });

    test("handles large quantities", function(){
        let items = {apple: 5000, banana: 3000};
        expect(cart.getTotalItems(items)).toBe(8000);
    });
});
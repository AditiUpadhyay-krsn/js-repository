const myNums = [1, 2, 3, 4]

const initialValue = 3
// const total = myNums.reduce( (accumulator, currentValue) => {
//     console.log(`acc: ${accumulator} and currentValue: ${currentValue}`);
//     return accumulator + currentValue;
// }, initialValue )

const total = myNums.reduce( (acc, curr) => acc+curr, 10 )

console.log(total);

const shoppingCart = [
    {
        itemName: "Js course",
        price: 2999
    },
    {
        itemName: "Mobile course",
        price: 5999
    },
    {
        itemName: "DS course",
        price: 12999
    },
    {
        itemName: "Python course",
        price: 999
    }
]

const priceToPay = shoppingCart.reduce( (acc, item) => acc + item.price, 0 )
console.log(priceToPay);
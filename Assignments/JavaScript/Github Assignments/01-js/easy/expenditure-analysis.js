/*
  Implement a function `calculateTotalSpentByCategory` which takes a list of transactions as parameter
  and return a list of objects where each object is unique category-wise and has total price spent as its value.
  Transaction - an object like { itemName, category, price, timestamp }.
  Output - [{ category1 - total_amount_spent_on_category1 }, { category2 - total_amount_spent_on_category2 }]

  Once you've implemented the logic, test your code by running
  - `npm run test-expenditure-analysis`
*/

function calculateTotalSpentByCategory(transactions) {
  let result = [];
  let availableCategories = [];
  for (let t of transactions) {
    if (!availableCategories.includes(t.category)) {
      result.push({ category: t.category, total: t.price });
      availableCategories.push(t.category);
    } else {
      for (let r of result) {
        if (r.category == t.category) {
          r.total += t.price;
        }
      }
    }
  }
  return result;
}
const transactions = [
  {
    itemName: "Coffee",
    category: "Food",
    price: 150,
    timestamp: 1720000000,
  },
  {
    itemName: "Burger",
    category: "Food",
    price: 450,
    timestamp: 1720003600,
  },
  {
    itemName: "Headphones",
    category: "Electronics",
    price: 2500,
    timestamp: 1720007200,
  },
  {
    itemName: "Notebook",
    category: "Stationery",
    price: 120,
    timestamp: 1720010800,
  },
  {
    itemName: "Pizza",
    category: "Food",
    price: 800,
    timestamp: 1720014400,
  },
  {
    itemName: "Keyboard",
    category: "Electronics",
    price: 1800,
    timestamp: 1720018000,
  },
  {
    itemName: "Pen",
    category: "Stationery",
    price: 50,
    timestamp: 1720021600,
  },
  {
    itemName: "T-shirt",
    category: "Clothing",
    price: 900,
    timestamp: 1720025200,
  },
];
console.log(calculateTotalSpentByCategory(transactions));

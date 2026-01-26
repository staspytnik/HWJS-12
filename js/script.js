//! 1 Напиши скрипт, який, для об'єкта user
const user = {
  name: "Yarik",
  hobby: "basketball",
  premium: true,
};

user.mood = "happy";

user.hobby = "skydiving";

user.premium = false;

const keys = Object.keys(user);

for (const key of keys) {
  console.log(`${key}: ${user[key]}`);
}

//? Деструктуризація
const { name, hobby, premium } = user;

//! 2 Напиши функцію countProps(obj), яка рахує кількість властивостей в об'єкті. Функція повертає число — кількість властивостей.
function countProps(obj) {
  return Object.keys(obj).length;
}

console.log(countProps(user));

//! 3 Напиши функцію findBestEmployee(employees), яка приймає об'єкт співробітників і повертає ім'я найпродуктивнішого (який виконав більше всіх задач). Співробітники і кількість виконаних завдань містяться як властивості об'єкта в форматі "ім'я":"кількість задач".
const employees = {
  david: 12,
  denis: 47,
  jhonny: 14,
  giorno: 93,
};

function findBestEmployee(employees) {
  let bestEmployee = "";
  let biggestAmountOfTasks = 0;

  const keys = Object.keys(employees);

  for (const key of keys) {
    if (employees[key] > biggestAmountOfTasks) {
      biggestAmountOfTasks = employees[key];
      bestEmployee = key;
    }
  }

  return bestEmployee;
}
//? Деструктуризація

function countTotalSalary(employees) {
  const { david, denis, jhonny, giorno } = employees;

  return david + denis + jhonny + giorno;
}

console.log(findBestEmployee(employees));

//! 4 Напиши функцію countTotalSalary(employees) приймаючу об'єкт зарплат. Функція рахує загальну суму зарплати працівників і повертає її. Кожне поле об'єкта, переданого в функцію, має вигляд "ім'я":"зарплата".
function countTotalSalary(employees) {
  let totalSalary = 0;

  const salaries = Object.values(employees);

  for (const salary of salaries) {
    totalSalary += salary;
  }
  return totalSalary;
}
console.log(countTotalSalary(employees));

//! 5 Напиши функцію getAllPropValues(arr, prop), яка отримує масив об'єктів і ім'я властивості. Повертає масив значень певної властивості prop з кожного об'єкта в масиві.
const getAllPropValues = function (arr, prop) {
  const result = [];

  // for (const obj of arr) {
  // if (prop in obj) {
  //   result.push(obj[prop]);
  // }
  // }
  //? Деструктуризація
  for (const obj of arr) {
    const { [prop]: value } = obj;

    if (value !== undefined) {
      result.push(value);
    }
  }
  return result;
};

const products = [
  { name: "Apple", price: 20, quantity: 15 },
  { name: "Banana", price: 30, quantity: 25 },
  { name: "Kiwi", price: 40, quantity: 5 },
];

console.log(getAllPropValues(products, "name"));

console.log(getAllPropValues(products, "price"));

//! 6 Напиши функцію calculateTotalPrice(allProdcuts, productName), яка отримує масив об'єктів та ім'я продукту (значення властивості name). Повертає загальну вартість продукту (ціна * кількість). Викличи функції для перевірки працездатності твоєї реалізації.
const calculateTotalPrice = function (allProdcuts, productName) {
  let total = 0;

  for (const product of allProdcuts) {
    if (product.name === productName) {
      //? Деструктуризація
      const { name, price, quantity } = product;
      if (name === productName) {
        total += price * quantity;
      }
    }
  }
  return total;
};

console.log(calculateTotalPrice(products, "Apple"));

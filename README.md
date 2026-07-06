# 🧮 Faulty Calculator

A fun JavaScript project that simulates a **faulty calculator**. Most of the time it performs the correct calculation, but occasionally it intentionally gives the wrong answer!

## 🚀 Features

* Takes two numbers as input.
* Accepts an arithmetic operator (`+`, `-`, `*`, `/`).
* Uses a random number to determine whether the calculator behaves correctly.
* Gives the correct result **90% of the time**.
* Gives an intentionally incorrect result **10% of the time**.

## 🛠️ Technologies Used

* HTML
* JavaScript

## 📌 How It Works

1. The user enters:

   * First number
   * Operator (`+`, `-`, `*`, `/`)
   * Second number
2. A random number is generated using `Math.random()`.
3. If the random number is greater than `0.1`, the calculator performs the correct operation.
4. Otherwise, it changes the operator and returns an incorrect result.

### Faulty Operator Mapping

| Original Operator | Faulty Operator |
| ----------------- | --------------- |
| `+`               | `-`             |
| `-`               | `/`             |
| `*`               | `+`             |
| `/`               | `**`            |

## 📂 Project Structure

```text
Faulty-Calculator/
│── index.html
│── script.js
└── README.md
```

## 📸 Example

```text
Enter first number: 10
Enter operator: *
Enter second number: 5

Correct Result (90% chance): 50
Faulty Result (10% chance): 15
```

## 📚 What I Learned

* Working with `Math.random()`
* Using `if...else` statements
* Taking user input with `prompt()`
* Displaying output using `alert()` and `console.log()`
* Building a simple JavaScript logic-based project

## 👩‍💻 Author

**Akshita**

Learning JavaScript by building beginner-friendly projects.


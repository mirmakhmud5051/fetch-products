// let button = document.getElementById('button')
// console.log(button);

// let products = document.getElementById('products')
// console.log(products);

// button.addEventListener( 'click', () => {
//   fetch(`https://dummyjson.com/products`)
//   .then((res) => res.json())
//   .then((data) => {
//     products.innerHTML = data.products.map(
//       (products) => `
//       <h1>${product.title}</h1>
//       <p>${products.description}</p>
//       <img src="${product.thumbnail}" alt="">
//       `
//     )
//   })
//   .catch((err) => console.error(err));
  
// })

let button = document.getElementById('button')
console.log(button);

let products = document.getElementById('products')
console.log(products);

button.addEventListener('click', () => {
  fetch(`https://dummyjson.com/products`)
  .then((res) => res.json())
  .then((data) => {
    products.innerHTML = data.products.map(
      (product) => `
      <div  style="display: flex; align-items:center; flex-direction: column; justify-content: center; border: 2px solid black; padding: 10px 20px; width: 300px">
      <h1 >${product.title}</h1>
      <p style="width = "200px">${product.description}</p>
      <img src="${product.thumbnail}" alt="${product.title}">
     </div>
      `
    );
  })
  .catch((err) => console.error(err));
})

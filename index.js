const productApi = `https://fakestoreapi.com/products`;
const productContentElm = document.querySelector(".product-content");
const filterListElm = document.querySelector(".filter-list");
const selectFilterElm = document.querySelector(".selectFilter");
let allProducts = [];
let allProductList = [];
let allProductCartList = [];

const showData = () => {
  const html = allProducts.map((curElm) => {
    if (!allProductList.includes(curElm.category)) {
      filterListElm.innerHTML += `
            <li><lable><input type='checkbox' value="${curElm.category}"></lable>${curElm.category}</li>
        `;

      selectFilterElm.innerHTML += `
        <option value="${curElm.category}">${curElm.category}</option>
        `;
      allProductList.push(curElm.category);
    }

    if (allProductCartList.length === 0) {
      allProductCartList = allProductList;
    }

    if (allProductCartList.includes(curElm.category)) {
      return `
            <div class="product-box">
                <div class="img-box">
                    <img src="${curElm.image}" alt="">
                </div>
                <h2 class="product-title">Casual Green Polo</h2>
                <div class="price-and-cart">
                    <span class="price">$100</span>
                    <button class="add-cart">Add to cart</button>
                    <a href="details.html?id=${curElm.id}" class="details">Details</a>
                </div>
            </div>
        `;
    }
  });
  productContentElm.innerHTML = html.join("");
  filterList();
  selectShow();
};

const selectShow = () => {
  selectFilterElm.addEventListener("change", () => {
    allProductCartList = [selectFilterElm.value];
    showData(allProducts);
  });
};

const filterList = () => {
  filterListElm.addEventListener("click", () => {
    allProductCartList = [];
    const inputCheckElm = document.querySelectorAll("input[type='checkbox']");
    inputCheckElm.forEach((curElm) => {
      if (curElm.checked) {
        allProductCartList.push(curElm.value);
      }
    });
    showData(allProducts);
  });
};

const getData = async () => {
  const res = await fetch(productApi);
  const data = await res.json();
  allProducts = data;
  showData();
};

getData();

const productDetailsElm = document.querySelector(".product-details");

const productDetails = () => {
  //   let arr = new Array(5).fill(0);
  const showDetails = async () => {
    const id = window.location.search.split("=")[1];
    const res = await fetch(productApi);
    const data = await res.json();
    const check = data.find((curElm) => curElm.id == id);

    productDetailsElm.innerHTML = `
        <h1>${check.title}</h1>
        ${new Array(5)
          .fill(0)
          .map(() => {
            return `<span class="rating">&#9733;</span>`;
          })
          .join("")}
    `;

    ratingElm();
  };
  showDetails();
};

let ratingScore = 0;
const ratingElm = () => {
  const allRating = document.querySelectorAll(".rating");
  allRating.forEach((curElm, index) => {
    curElm.addEventListener("click", () => {
      ratingScore = index + 1;
      handleClick(allRating);
    });
  });
};

const handleClick = (allRating) => {
  allRating.forEach((curElm, index) => {
    if (index < ratingScore) {
      curElm.classList.add("active");
    } else {
      curElm.classList.remove("active");
    }
  });
};

productDetails();

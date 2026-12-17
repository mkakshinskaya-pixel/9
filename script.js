
function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}
async function loadUsers() {
    console.log("грузим пользователей......");
    await delay(2000);
    console.log("пользователи загружены");
}
async function loadProducts() {
    console.log("загрузка товаров......");
    await delay(2000);
    console.log("товары загруж");
}
async function loadOrders() {
    console.log("подгрузка заказов......");
    await delay(2000);
    console.log("заказы загружены");
}


 
async function getCurrencyRates() {
    const currencyBlock = document.getElementById("currency");

    try {
        const response = await fetch(' 'https://belarusbank-currency-api.onrender.com/api/currency'');

        if (!response.ok) {
            throw new Error("Ошибка получения данных");
        }

        const data = await response.json();

        console.log("Курсы валют Беларусбанка:");
        console.log(data);

        currencyBlock.innerHTML = "";

        data.forEach(branch => {
            const item = document.createElement("div");

            const title = document.createElement("h3");
            title.textContent = branch.name || "Отделение Беларусбанка";

            const rates = document.createElement("p");

            rates.textContent =
                `USD: покупка ${branch.USD_in}, продажа ${branch.USD_out} | ` +
                `EUR: покупка ${branch.EUR_in}, продажа ${branch.EUR_out} | ` +
                `RUB: покупка ${branch.RUB_in}, продажа ${branch.RUB_out}`;

            item.append(title, rates);
            currencyBlock.append(item);
        });

    } catch (error) {
        console.error("Ошибка запроса:", error);
        currencyBlock.textContent = "Не удалось загрузить курсы валют.";
    }
}



async function startLoading(){

    await loadUsers();
    await loadProducts();
    await loadOrders();
 console.log("все задачи выполнены!!!!!! :)");
 fetch('https://dummyjson.com/posts')
  .then(response => response.json())
  .then(data => {
    console.log('cписок названий постов:');

    data.posts.forEach(post => {
      console.log(post.title);
    });
  })
  .catch(error => {
    console.error('ошибка запроса:', error);
  });

   await getCurrencyRates();
  


};

startLoading();


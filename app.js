document.getElementById("orderForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const dish = document.getElementById("dish").value;
    const quantity = document.getElementById("quantity").value;

    const orderText = `${name} ordered ${quantity} x ${dish}`;

    const li = document.createElement("li");
    li.textContent = orderText;

    document.getElementById("ordersList").appendChild(li);

    this.reset();
});
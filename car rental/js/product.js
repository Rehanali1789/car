function updateCarPrice(select) {

  const prices = select.getAttribute("data-prices").split(",");
  const hoursList = select.getAttribute("data-hours").split(",");
  const index = parseInt(select.value);

  const card = select.closest(".car-card");

  // Update price text
  card.querySelector(".price span").innerText = prices[index];

  // Update booking link
  const bookBtn = card.querySelector(".book-btn");
  const car = bookBtn.getAttribute("data-car");
  const type = bookBtn.getAttribute("data-type");

  bookBtn.href =
    "booking.html?type=" + type +
    "&car=" + encodeURIComponent(car) +
    "&hours=" + hoursList[index] +
    "&price=" + prices[index];
}
w
const params = new URLSearchParams(window.location.search);
const type = params.get("type");
const hours = parseInt(params.get("hours"));
const price = params.get("price");

const selfForm = document.getElementById("selfForm");
const luxuryForm = document.getElementById("luxuryForm");

selfForm.style.display = "none";
luxuryForm.style.display = "none";

function setupForm(prefix) {
  document.getElementById(prefix + "Hours").value = hours;
  document.getElementById(prefix + "Price").value = price;
  document.getElementById(prefix + "ShowHours").innerText = hours + " Hours";
  document.getElementById(prefix + "ShowPrice").innerText = price;

  function calculateReturn() {
    const d = document.getElementById(prefix + "PickupDate").value;
    const t = document.getElementById(prefix + "PickupTime").value;
    if (!d || !t) return;

    const dt = new Date(d + "T" + t);
    dt.setHours(dt.getHours() + hours);

    document.getElementById(prefix + "ReturnDate").value =
      dt.toISOString().split("T")[0];
    document.getElementById(prefix + "ReturnTime").value =
      dt.toTimeString().slice(0, 5);
  }

  document.getElementById(prefix + "PickupDate").addEventListener("change", calculateReturn);
  document.getElementById(prefix + "PickupTime").addEventListener("change", calculateReturn);
}

if (type === "luxury") {
  luxuryForm.style.display = "block";
  setupForm("lux");
} else {
  selfForm.style.display = "block";
  setupForm("self");
}

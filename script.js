document.getElementById("bookingForm")?.addEventListener("submit", function(event) {
  event.preventDefault();

  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let resource = document.getElementById("resource").value;
  let date = document.getElementById("date").value;
  let time = document.getElementById("time").value;

  if(name && email && resource && date && time){
    let bookings = JSON.parse(localStorage.getItem("bookings")) || [];
    bookings.push({name,email,resource,date,time});
    localStorage.setItem("bookings", JSON.stringify(bookings));

    const confirmMsg = document.getElementById("confirmation");
    confirmMsg.classList.remove("d-none");
    confirmMsg.style.opacity = 1;
    setTimeout(() => confirmMsg.style.opacity = 0, 3000);

    this.reset();
    displayBookings();
  } else {
    alert("⚠ Please fill all fields.");
  }
});

function displayBookings(){
  const container = document.getElementById("bookingSummary");
  const bookings = JSON.parse(localStorage.getItem("bookings")) || [];
  let html = <h4>All Bookings:</h4><div class="row g-3">;
  bookings.forEach(b => {
    html += `<div class="col-md-4">
      <div class="card p-3 shadow-sm bg-pastel-light">
        <h6>${b.name}</h6>
        <p>${b.email}</p>
        <p>${b.resource}</p>
        <p>${b.date} | ${b.time}</p>
      </div>
    </div>`;
  });
  html += </div>;
  container.innerHTML = html;
}

displayBookings();

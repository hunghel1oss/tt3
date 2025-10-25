// Nút tìm kiếm ở Hero
document.getElementById("btnSearch").addEventListener("click", function () {
  let keyword = document.querySelector(".search-box input").value;
  let country = document.querySelector(".search-box select").value;
  alert("Tìm kiếm: " + keyword + " | Quốc gia: " + country);
});

// Lọc công việc
document.getElementById("btnFilter").addEventListener("click", function () {
  let country = document.getElementById("filterCountry").value;
  let job = document.getElementById("filterJob").value;
  let target = document.getElementById("filterTarget").value;
  alert(`Lọc theo: ${country}, ${job}, ${target}`);
});

// Form ứng tuyển
document.getElementById("applyForm").addEventListener("submit", function (e) {
  e.preventDefault();
  alert("Cảm ơn bạn đã ứng tuyển! Chúng tôi sẽ liên hệ sớm.");
});

// Slider đối tác (demo tự động chạy)
let index = 0;
let partners = document.querySelectorAll(".partner");
setInterval(() => {
  partners.forEach((el, i) => {
    el.style.display = (i === index) ? "block" : "none";
  });
  index = (index + 1) % partners.length;
}, 3000);

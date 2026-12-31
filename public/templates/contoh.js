// Tombol di halaman contoh belum tersambung ke bisnis siapa pun, jadi diberi keterangan.
(function () {
  var box = document.createElement("div"), timer
  box.id = "catatan-contoh"
  box.setAttribute("role", "status")
  document.body.appendChild(box)
  window.catatan = function (text) { box.textContent = text; box.className = "on"; clearTimeout(timer); timer = setTimeout(function () { box.className = "" }, 3800) }
  document.addEventListener("click", function (e) {
    var el = e.target.closest("[data-contoh]")
    if (!el) return
    e.preventDefault()
    window.catatan(el.getAttribute("data-contoh") || "Di website aslinya, tombol ini terhubung ke WhatsApp bisnismu.")
  })
  document.addEventListener("submit", function (e) { e.preventDefault(); window.catatan("Di website aslinya, isian ini dikirim ke WhatsApp atau email bisnismu.") })
})()

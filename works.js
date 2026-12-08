// Add your work here: put files in /images and list them.
// title + caption: shown beside the image on its own page. Both optional.
var works = [
  { src: "images/02.jpg", alt: "Portrait", caption: "" },
  { src: "images/11.jpg", alt: "Portrait", caption: "" },
  { src: "images/03.jpg", alt: "Portrait", caption: "" },
  { src: "images/04.jpg", alt: "Diptych", caption: "" },
  { src: "images/06.jpg", alt: "Ruben, Notting Hill", title: "Ruben, Notting Hill, 2026", caption: "For @fo_wave" },
  { src: "images/07.jpg", alt: "Portrait", caption: "" },
  { src: "images/08.jpg", alt: "Diptych", caption: "" },
  { src: "images/09.jpg", alt: "Portrait", caption: "" },
  { src: "images/10.jpg", alt: "Diptych", caption: "" },
  { src: "images/12.jpg", alt: "Portrait", caption: "" },
  { src: "images/13.jpg", alt: "Portrait", caption: "" },
  { src: "images/14.jpg", alt: "Portrait", caption: "" },
  { src: "images/15.jpg", alt: "Portrait", caption: "" },
  { src: "images/16.jpg", alt: "Portrait", caption: "" },
  { src: "images/17.jpg", alt: "Portrait", caption: "" },
  { src: "images/18.jpg", alt: "Portrait", caption: "", scale: 0.8 },
];

// Order: "Reorder" in the grid saves the order in this browser (it also applies to the
// single-image pages). Use "Copy order" and send it over to make it permanent.
(function () {
  try {
    localStorage.removeItem("works-layout-v2");
    var o = JSON.parse(localStorage.getItem("works-order-v2") || "null");
    if (!o) return;
    var rank = function (w) { var k = o.indexOf(w.src); return k < 0 ? 1e6 + works.indexOf(w) : k; };
    works.sort(function (a, b) { return rank(a) - rank(b); });
  } catch (e) {}
})();

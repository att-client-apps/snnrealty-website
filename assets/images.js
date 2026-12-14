/* ONE PLACE TO CHANGE IMAGES
   Paste a Pexels/Unsplash image URL (or a local file like "assets/img/benson-town.jpg") for any slot.
   Leave "" to keep the built-in illustration. If a URL fails to load, the illustration is shown instead. */
window.SNN_IMAGES = {
  "benson-town":
    "https://images.pexels.com/photos/28349706/pexels-photo-28349706/free-photo-of-a-tall-building-with-many-windows-and-a-tree-in-front.jpeg?auto=compress&cs=tinysrgb&w=1400",
  "jp-nagar":
    "https://images.pexels.com/photos/19046330/pexels-photo-19046330/free-photo-of-modern-office-building.jpeg?auto=compress&cs=tinysrgb&w=1400",
  "koramangala-116ft":
    "https://images.pexels.com/photos/16501678/pexels-photo-16501678/free-photo-of-edp-headquarters-building-in-lisbon-portugal.jpeg?auto=compress&cs=tinysrgb&w=1400",
  "koramangala-4000":
    "https://images.pexels.com/photos/30967522/pexels-photo-30967522/free-photo-of-symmetrical-modern-building-facade-in-bristol.jpeg?auto=compress&cs=tinysrgb&w=1400",
  banaswadi:
    "https://images.pexels.com/photos/31372931/pexels-photo-31372931/free-photo-of-symmetrical-office-building-windows-in-bristol.jpeg?auto=compress&cs=tinysrgb&w=1400",
  ganganagar:
    "https://images.pexels.com/photos/19046330/pexels-photo-19046330/free-photo-of-modern-office-building.jpeg?auto=compress&cs=tinysrgb&w=1400",
  "hosur-road":
    "https://images.pexels.com/photos/30195869/pexels-photo-30195869/free-photo-of-modern-high-rise-building-in-urban-setting.jpeg?auto=compress&cs=tinysrgb&w=1400",
  "bg-road":
    "https://images.pexels.com/photos/18920253/pexels-photo-18920253/free-photo-of-modern-building-with-a-skyway-bridge.jpeg?auto=compress&cs=tinysrgb&w=1400",
  "orr-doddanekkundi":
    "https://images.pexels.com/photos/36845507/pexels-photo-36845507/free-photo-of-modern-architecture-in-sao-paulo-cityscape.jpeg?auto=compress&cs=tinysrgb&w=1400",
  "mission-road-land": "",
  "hero-commercial":
    "https://images.pexels.com/photos/19046330/pexels-photo-19046330/free-photo-of-modern-office-building.jpeg?auto=compress&cs=tinysrgb&w=1400",
  "hero-investment":
    "https://images.pexels.com/photos/30195869/pexels-photo-30195869/free-photo-of-modern-high-rise-building-in-urban-setting.jpeg?auto=compress&cs=tinysrgb&w=1400",
  "hero-land": "assets/img/land.jpg",
};
(function () {
  var map = window.SNN_IMAGES;
  [].forEach.call(document.querySelectorAll("img[data-img]"), function (im) {
    var u = map[im.getAttribute("data-img")],
      box = im.parentNode,
      fb = im.getAttribute("src");
    if (!u) {
      box.classList.add("ill");
      return;
    }
    im.onerror = function () {
      im.onerror = null;
      im.src = fb;
      box.classList.add("ill");
    };
    im.src = u;
  });
})();

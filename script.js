$(function () {
  // highlight current page in the menu
  var file = location.pathname.split("/").pop() || "index.html";
  $("nav a.link").each(function () {
    if ($(this).attr("href") === file) { $(this).addClass("active").attr("aria-current", "page"); }
  });

  // mobile menu
  $("#menu").on("click", function () { $("nav").toggleClass("open"); });

  // theme toggle (remembered in the browser)
  try { var t = localStorage.getItem("theme"); if (t) { document.documentElement.setAttribute("data-theme", t); } } catch (e) {}
  $("#theme").on("click", function () {
    var dark = getComputedStyle(document.documentElement).colorScheme === "dark";
    var next = dark ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
  });

  // print / save resume as PDF
  $("#print").on("click", function () { window.print(); });

  // contact form: validates, then opens the visitor's email app
  $("#send").on("click", function () {
    var n = $.trim($("#n").val()), e = $.trim($("#e").val()), m = $.trim($("#m").val()), ok = true;
    $(".err").text(""); $("#note").hide();
    if (n.length < 2) { $("#en").text("Enter your name."); ok = false; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)) { $("#ee").text("Enter a valid email address."); ok = false; }
    if (m.length < 10) { $("#em").text("Write at least 10 characters."); ok = false; }
    if (!ok) { return; }
    var body = m + "\n\nFrom: " + n + " (" + e + ")";
    window.location.href = "mailto:navyapatgar2006@gmail.com?subject=" +
      encodeURIComponent("Message from " + n) + "&body=" + encodeURIComponent(body);
    $("#note").fadeIn();
  });
});

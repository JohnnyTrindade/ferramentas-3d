// Tema claro/escuro: segue o sistema até a pessoa escolher no botão .tema; a escolha vale para todas as ferramentas.
(function(){
  var CHAVE = "ferramentas3d.tema", raiz = document.documentElement;
  try { var t = localStorage.getItem(CHAVE); if (t === "dark" || t === "light") raiz.dataset.theme = t; } catch(e) {}
  function atual(){ return raiz.dataset.theme || (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark"); }
  function pintar(){
    var cor = getComputedStyle(raiz).getPropertyValue("--surface").trim(), meta = document.querySelector('meta[name="theme-color"]');
    if (meta && cor) meta.content = cor;
    document.querySelectorAll(".tema").forEach(function(b){
      var escuro = atual() === "dark";
      b.textContent = escuro ? "Tema claro" : "Tema escuro";
      b.setAttribute("aria-label", escuro ? "Mudar para o tema claro" : "Mudar para o tema escuro");
    });
  }
  document.addEventListener("DOMContentLoaded", function(){
    pintar();
    document.querySelectorAll(".tema").forEach(function(b){ b.addEventListener("click", function(){
      raiz.dataset.theme = atual() === "dark" ? "light" : "dark";
      try { localStorage.setItem(CHAVE, raiz.dataset.theme); } catch(e) {}
      pintar();
    }); });
    matchMedia("(prefers-color-scheme: light)").addEventListener("change", pintar);
  });
})();

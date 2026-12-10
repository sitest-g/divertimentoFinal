const pagina = document.documentElement;
const botaoTema = document.querySelector(".tema");
const botoesFiltro = document.querySelectorAll(".filtro");
const relogios = document.querySelectorAll(".item");

botaoTema.onclick = function () {
  if (pagina.dataset.tema === "escuro") {
    pagina.dataset.tema = "claro";
    botaoTema.textContent = "Tema escuro";
  } else {
    pagina.dataset.tema = "escuro";
    botaoTema.textContent = "Tema claro";
  }
};

for (const botao of botoesFiltro) {
  botao.onclick = function () {
    document.querySelector(".filtro.ativo").classList.remove("ativo");
    botao.classList.add("ativo");

    for (const relogio of relogios) {
      relogio.classList.add("oculto");

      if (botao.dataset.filtro === "todos" || botao.dataset.filtro === relogio.dataset.tipo) {
        relogio.classList.remove("oculto");
      }
    }
  };
}

// ============================================================
// AURUM - Script Simples do Projeto
// ============================================================

// Função para filtrar os imóveis do catálogo
function filtrar() {
  const tipo = document.getElementById("f-type") ? document.getElementById("f-type").value : "todos";
  const cidade = document.getElementById("f-location") ? document.getElementById("f-location").value : "todos";
  const preco = document.getElementById("f-price") ? document.getElementById("f-price").value : "todos";
  const busca = document.getElementById("buscar") ? document.getElementById("buscar").value.toLowerCase().trim() : "";

  const cartoes = document.querySelectorAll(".cartao-imovel");
  let contador = 0;

  cartoes.forEach(function (cartao) {
    const tipoCartao = cartao.getAttribute("data-tipo") || "";
    const cidadeCartao = cartao.getAttribute("data-cidade") || "";
    const precoCartao = Number(cartao.getAttribute("data-preco")) || 0;
    const textoCartao = cartao.innerText.toLowerCase();

    // Verificações simples
    const bateuTipo = (tipo === "todos" || tipoCartao === tipo);
    const bateuCidade = (cidade === "todos" || cidadeCartao === cidade);
    const bateuBusca = (busca === "" || textoCartao.includes(busca));

    let bateuPreco = true;
    if (preco === "ate20") bateuPreco = (precoCartao <= 20000000);
    if (preco === "20a30") bateuPreco = (precoCartao >= 20000000 && precoCartao <= 30000000);
    if (preco === "acima30") bateuPreco = (precoCartao > 30000000);

    // Se atender a todos os filtros, exibe; senão, esconde
    if (bateuTipo && bateuCidade && bateuPreco && bateuBusca) {
      cartao.style.display = "";
      contador++;
    } else {
      cartao.style.display = "none";
    }
  });

  // Atualiza o texto de resultado
  const resultado = document.getElementById("resultando");
  if (resultado) {
    resultado.textContent = contador + " imóvel(is) encontrado(s)";
  }
}

// Botão de Limpar
const btnReset = document.getElementById("btn-reset");
if (btnReset) {
  btnReset.addEventListener("click", function () {
    if (document.getElementById("f-type")) document.getElementById("f-type").value = "todos";
    if (document.getElementById("f-location")) document.getElementById("f-location").value = "todos";
    if (document.getElementById("f-price")) document.getElementById("f-price").value = "todos";
    if (document.getElementById("buscar")) document.getElementById("buscar").value = "";
    filtrar();
  });
}

// Eventos dos filtros e busca
const selectTipo = document.getElementById("f-type");
if (selectTipo) selectTipo.addEventListener("change", filtrar);

const selectCidade = document.getElementById("f-location");
if (selectCidade) selectCidade.addEventListener("change", filtrar);

const selectPreco = document.getElementById("f-price");
if (selectPreco) selectPreco.addEventListener("change", filtrar);

const campoBusca = document.getElementById("buscar");
if (campoBusca) campoBusca.addEventListener("input", filtrar);

// Envio do formulário de contato
const formulario = document.querySelector(".formulario-contato");
const feedbackFormulario = document.getElementById("form-feedback");
if (formulario) {
  formulario.addEventListener("submit", function (e) {
    e.preventDefault();
    if (feedbackFormulario) {
      feedbackFormulario.textContent = "Solicitação registrada nesta demonstração. Nenhum dado foi enviado pela internet.";
      feedbackFormulario.hidden = false;
    }
    formulario.reset();
  });
}

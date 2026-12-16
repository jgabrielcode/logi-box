document.getElementById("btnStart").addEventListener("click", () => {
  const selectedType = document.querySelector(
    'input[name="conversionType"]:checked',
  ).value;
  localStorage.setItem("conversionType", selectedType);
  window.location.href =
    selectedType === "caixas"
      ? "./pages/cadastro.html"
      : "./pages/milheiro.html";
});

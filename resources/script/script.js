async function loadData(cep) {
    const RESPONSE = await fetch (`https://viacep.com.br/ws/${cep}/json/`);
    return await RESPONSE.json();
}
let cepDigitado = Number(prompt("Digite um CEP:"))
let dados = await loadData(cepDigitado)
console.log(dados)

let body = document.querySelector("body")

body.innerHTML =
`
<div class="caixinha">
<h1>BUSQUE POR UM CEP</h1>
<ul>
<p>${dados.cep}</p>
<p>${dados.logradouro}</p>
<p>${dados.complemento}</p>
<p>${dados.unidade}</p>
<p>${dados.bairro}</p>
<p>${dados.localidade}</p>
<p>${dados.uf}</p>
<p>${dados.estado}</p>
<p>${dados.regiao}</p>
<p>${dados.ddd}</p>
<ul>
</div>
`
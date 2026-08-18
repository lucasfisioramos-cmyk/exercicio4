let reservas = [];
let totalPorQuarto = {S:0, L:0, P:0};
let totalPorTemporada = {B:0, A:0, F:0};
let cafeContagem = {S:0, N:0};

function calcularReserva(reserva, valorBase, valorCafe){
  let diaria = valorBase;

  // Ajuste por tipo de quarto
  switch(reserva.tipoQuarto){
    case "S": diaria = valorBase; break;
    case "L": diaria = valorBase * 1.5; break;
    case "P": diaria = valorBase * 2; break;
  }

  // Ajuste por temporada
  switch(reserva.temporada){
    case "B": diaria = diaria; break;
    case "A": diaria = diaria * 1.25; break;
    case "F": diaria = diaria * 1.40; break;
  }

  // Café da manhã
  let cafeTotal = 0;
  if(reserva.cafe === "S"){
    cafeTotal = valorCafe * reserva.hospedes * reserva.diarias;
    cafeContagem.S++;
  } else {
    cafeContagem.N++;
  }

  reserva.valorTotal = (diaria * reserva.diarias) + cafeTotal;

  // Atualiza totais
  totalPorQuarto[reserva.tipoQuarto] += reserva.valorTotal;
  totalPorTemporada[reserva.temporada] += reserva.valorTotal;
}

document.getElementById("reservaForm").addEventListener("submit", function(e){
  e.preventDefault();

  let valorBase = parseFloat(document.getElementById("valorBase").value);
  let valorCafe = parseFloat(document.getElementById("valorCafe").value);

  if(isNaN(valorBase) || valorBase <= 0 || isNaN(valorCafe) || valorCafe < 0){
    alert("Informe valores válidos para diária e café!");
    return;
  }

  let codigoReserva = document.getElementById("codigoReserva").value;
  if(reservas.some(r => r.codigoReserva === codigoReserva)){
    alert("Código da reserva já existente!");
    return;
  }

  let reserva = {
    codigoReserva: codigoReserva,
    tipoQuarto: document.getElementById("tipoQuarto").value,
    temporada: document.getElementById("temporada").value,
    diarias: parseInt(document.getElementById("diarias").value),
    hospedes: parseInt(document.getElementById("hospedes").value),
    cafe: document.getElementById("cafe").value
  };

  calcularReserva(reserva, valorBase, valorCafe);
  reservas.push(reserva);

  alert("Reserva cadastrada com sucesso!");
  gerarRelatorio();
});

function gerarRelatorio(){
  if(reservas.length === 0) return;

  let totalReservas = reservas.length;
  let somaValores = reservas.reduce((acc,r) => acc + r.valorTotal, 0);
  let mediaValores = somaValores / totalReservas;

  let maior = reservas.reduce((a,b) => a.valorTotal > b.valorTotal ? a : b);
  let menor = reservas.reduce((a,b) => a.valorTotal < b.valorTotal ? a : b);

  let ocupacaoTotal = reservas.reduce((acc,r) => acc + (r.diarias * r.hospedes), 0);
  let valorMedioHospede = somaValores / ocupacaoTotal;

  document.getElementById("resultado").innerHTML = `
    <p><strong>Total de reservas:</strong> ${totalReservas}</p>
    <p><strong>Valor médio por reserva:</strong> R$ ${mediaValores.toFixed(2)}</p>
    <p><strong>Total por quarto Standard:</strong> R$ ${totalPorQuarto.S.toFixed(2)}</p>
    <p><strong>Total por quarto Luxo:</strong> R$ ${totalPorQuarto.L.toFixed(2)}</p>
    <p><strong>Total por quarto Premium:</strong> R$ ${totalPorQuarto.P.toFixed(2)}</p>
    <p><strong>Total por temporada Baixa:</strong> R$ ${totalPorTemporada.B.toFixed(2)}</p>
    <p><strong>Total por temporada Alta:</strong> R$ ${totalPorTemporada.A.toFixed(2)}</p>
    <p><strong>Total por temporada Feriado:</strong> R$ ${totalPorTemporada.F.toFixed(2)}</p>
    <p><strong>Reserva mais cara:</strong> Código ${maior.codigoReserva}, Tipo ${maior.tipoQuarto}, Temporada ${maior.temporada}, Hóspedes ${maior.hospedes}, Valor R$ ${maior.valorTotal.toFixed(2)}</p>
    <p><strong>Reserva mais barata:</strong> Código ${menor.codigoReserva}, Tipo ${menor.tipoQuarto}, Temporada ${menor.temporada}, Hóspedes ${menor.hospedes}, Valor R$ ${menor.valorTotal.toFixed(2)}</p>
    <p><strong>Reservas com café incluso:</strong> ${cafeContagem.S}</p>
    <p><strong>Reservas sem café:</strong> ${cafeContagem.N}</p>
    <p><strong>Ocupação total (diárias × hóspedes):</strong> ${ocupacaoTotal}</p>
    <p><strong>Valor médio por hóspede:</strong> R$ ${valorMedioHospede.toFixed(2)}</p>
  `;
}

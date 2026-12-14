// Illustrative display based on the desktop Lista V2 layout.
// All store, terminal and sale data here belong to the demonstration.
export function drawRegister(c: CanvasRenderingContext2D, scanned: boolean) {
  const ink = "#102342",
    blue = "#155eef",
    green = "#087443",
    gray = "#526480";
  const amount = scanned ? "R$ 48,90" : "R$ 0,00";
  const rect = (x: number, y: number, w: number, h: number, color: string, r = 12) => {
    c.fillStyle = color;
    c.beginPath();
    c.roundRect(x, y, w, h, r);
    c.fill();
  };
  function text(value: string, x: number, y: number, size: number, color = ink, weight = 700) {
    c.fillStyle = color;
    c.font = weight + " " + size + "px Manrope, Arial";
    c.fillText(value, x, y);
  }
  function key(label: string, x: number, y: number) {
    rect(x, y, 60, 44, "#e6edf9", 8);
    text(label, x + 12, y + 32, 26, blue);
  }
  rect(0, 0, 1600, 1000, "#e9eff6", 0);
  rect(0, 0, 1600, 100, "white", 0);
  text("☰", 30, 65, 42);
  text("Monalisa PDV", 115, 68, 52, ink, 850);
  text("●  Caixa aberto", 955, 63, 32, green);
  text("Terminal 01", 1270, 63, 32);
  rect(20, 114, 217, 65, blue);
  text("Venda", 65, 159, 36, "white");
  text("Delivery", 280, 159, 31);
  text("Menu Fiscal", 472, 159, 31);
  rect(18, 199, 1083, 552, "#f8fbff", 18);
  if (scanned) {
    [
      ["#", 42],
      ["Produto", 111],
      ["Qtd.", 480],
      ["Valor unit.", 584],
      ["Desconto", 756],
      ["Subtotal", 927],
    ].forEach(([value, x]) => text(String(value), Number(x), 260, 28, gray));
    rect(31, 288, 1056, 125, "#dceaff");
    rect(31, 288, 10, 125, blue);
    text("1", 57, 361, 32);
    rect(107, 305, 62, 91, "#f3ad36", 5);
    rect(107, 329, 62, 37, "#22292d", 2);
    text("CAFÉ", 113, 354, 18, "white");
    text("Café especial", 190, 348, 36, ink, 800);
    text("250 g", 191, 385, 27, gray);
    text("1", 497, 361, 34);
    text("48,90", 606, 361, 32);
    text("0,00", 790, 361, 32);
    text("48,90", 939, 361, 37, ink, 850);
  } else {
    rect(76, 268, 965, 397, "#ffffff", 24);
    text("Loja 01", 134, 365, 48);
    rect(132, 400, 850, 3, "#e0e8f2");
    text("PRÓXIMO CLIENTE", 128, 494, 78, blue, 850);
    text("Leia o código, CPF ou use um atalho abaixo", 134, 552, 36, gray, 600);
    text("●   CAIXA PRONTO PARA VENDER", 135, 615, 28, green);
  }
  rect(18, 768, 1083, 92, blue);
  rect(22, 772, 1075, 84, "white");
  text("Digite o código, CPF ou comanda...", 61, 828, 35, gray, 500);
  rect(18, 878, 1083, 105, "white");
  ["Produtos", "Clientes", "Consultar preço", "Cancelar item"].forEach((action, i) => {
    const x = [42, 270, 488, 814][i];
    key(["F2", "F7", "F6", "F5"][i], x, 907);
    text(action, x + 70, 939, 26);
  });
  rect(1120, 199, 462, 784, "white", 18);
  rect(1138, 218, 426, 123, "#eaf8f0");
  text("Cliente", 1160, 263, 28, green);
  text("Não identificado", 1160, 311, 40);
  rect(1138, 357, 426, 122, "#eef5ff");
  text("Tabela de preço em uso", 1160, 402, 28, blue);
  text("Preço padrão", 1160, 450, 40);
  ["Subtotal", "Desconto (-)", "Acréscimos (+)"].forEach((label, i) => {
    text(label, 1153, 544 + i * 54, 28, gray);
    text(i === 0 ? amount : "R$ 0,00", 1410, 544 + i * 54, 30);
  });
  rect(1146, 680, 403, 3, "#dce6f3");
  text("Total a pagar", 1152, 744, 39, blue);
  text(amount, 1144, 835, 82, blue, 850);
  rect(1138, 878, 426, 87, scanned ? green : "#dce4ec");
  text("→  Finalizar venda", 1157, 934, 33, scanned ? "white" : gray);
  key("F3", 1484, 899);
}

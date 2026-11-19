// The illustrated sale uses one clock shared by its readout and the 3D conductor.
window.describeMonaSyncSale = function describeSale(seconds) {
  const sendingStarts = 13;
  const transferDuration = 6;
  if (seconds < 4)
    return {
      stage: "register",
      text: "PDV 02 · Café registrado por R$ 9,90.",
      packet: -1,
    };
  if (seconds < 9)
    return {
      stage: "total",
      text: "PDV 02 · Segundo item incluído. Total de R$ 24,90.",
      packet: -1,
    };
  if (seconds < sendingStarts)
    return {
      stage: "closed",
      text: "Venda #1042 concluída no PDV 02.",
      packet: -1,
    };
  if (seconds < sendingStarts + transferDuration)
    return {
      stage: "sending",
      text: "O cupom de R$ 24,90 segue para o MonaSync.",
      packet: 1 - (seconds - sendingStarts) / transferDuration,
    };
  return {
    stage: "received",
    text: "Venda #1042 recebida no MonaSync · R$ 24,90.",
    packet: -1,
  };
};

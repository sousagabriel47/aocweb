function day1(input) {
  const lista1 = [];
  const lista2 = [];
  let resultado = 0;
  for (const a of input.split("\n")) {
    const [b, c] = a.split("   ");
    lista1.push(Number(b));
    lista2.push(Number(c));
  }
  lst1 = lista1.sort();
  lst2 = lista2.sort();
  for (const i in lst1) {
    resultado += Math.abs(lst1[i] - lst2[i]);
  }
  return resultado
}

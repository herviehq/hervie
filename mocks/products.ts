let products: Product[] = [
  {
    codigo: 7792216655138,
    nombre: 'Producto ejemplo',
    marca: 'Marca SA',
    crits: [
      {
        id_crit: 53,
        nombre_crit: 'Carne vacuna',
      },
    ],
  },
];

export const getProductInfoByBarcode = (barcode: number): ProductInfo => {
  const filteredProducts = products.filter(
    (product) => (product.codigo = barcode)
  );
  const { nombre, marca, crits } = filteredProducts[0];
  return { nombre, marca, crits };
};

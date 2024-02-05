export const validateBarcode = (barcode) => {
  if (barcode.length === 13) {
    let code = barcode.slice(0, 12);
    const checkDigit = ean13_checksum(code);
    if (barcode[12] === checkDigit) {
      return true;
    }
  }
  return false;
};

function ean13_checksum(message) {
  var checksum = 0;
  message = message.split('').reverse();
  for (var pos in message) {
    checksum += message[pos] * (3 - 2 * (pos % 2));
  }
  return ((10 - (checksum % 10)) % 10).toString();
}

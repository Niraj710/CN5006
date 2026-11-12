const Product = ({ productName, price }) => {
  const calculateVAT = () => {
    const vatRate = document.getElementById('vatRate')?.value ?? 0
    const priceWithVAT = Number(price) + (Number(price) * Number(vatRate)) / 100

    const vatMessageElement = document.getElementById('vatMessage')
    if (!vatMessageElement) return

    vatMessageElement.innerHTML = `<b style="color:green">Price including VAT: £${priceWithVAT}</b>`
  }

  return (
    <div>
      <h2>{productName}</h2>
      <p>Price: £{price}</p>

      <p>React Programming</p>
      <p>prepared by Dr.N.Qazi</p>
      <p>CN5006</p>

      <label>Enter VAT Rate (%): </label>
      <input type="number" id="vatRate" />

      <br />
      <br />

      <button onClick={calculateVAT}>Calculate VAT</button>
      <p id="vatMessage"></p>
    </div>
  )
}

export default Product

export default function InvoicePreWeb({ invoice, total, temp }) {
  const FormatNumber = ({ number }) => {
    const formatted = number.toLocaleString("en-US");
    return <span className="font-mono">{formatted}</span>;
  };
  return (
    <>
      {temp === "temp-one" && (
        <div className="font-semibold">
          <h1 className={`font-bold text-4xl text-center pt-1`}>INVOICE</h1>
          <div className={`flex pt-5 h-20 w-full`}>
            <div
              className={`w-[35%] h-8 rounded-r-full bg-(--color-three) relative`}>
              <div
                className={`bg-[#fff] absolute border-2 border-(--color-three) rounded-full w-8 h-[98%] right-0`}></div>
            </div>
            <div className="flex justify-items-center grow  m-auto ">
              {" "}
              <p className={`m-auto text-[1.4rem]`}>{invoice.invoiceNo}</p>
            </div>
            <div
              className={`w-[35%] h-8 rounded-l-full bg-(--color-three) relative ml-auto`}>
              <div
                className={`bg-[#fff] absolute border-2 border-(--color-three) rounded-full w-8 h-[98%] left-0`}></div>
            </div>
          </div>
          <div
            className={`flex justify-between text-sm mb-2 font-semibold p-1`}>
            <div>
               <p className={`font-semibold text-[0.7rem] mt-1 ml-1`}>
                INVOICE FROM :{" "}
              </p>
              <p className={`ml-1 font-semibold text-[0.7rem]`}>
                {invoice.invoiceFrom}
              </p>
              <p className={`font-semibold text-[0.7rem] mt-1 ml-1`}>
                INVOICE TO :{" "}
              </p>
              <p className={`ml-1 font-semibold text-[0.7rem]`}>
                {invoice.invoiceTo}
              </p>
            </div>
            <div className="text-center">
              <p> </p>
            </div>
            <div className={`font-semibold mt-0 mr-1 p-1`}>
              <p className={`text-[0.7rem]`}>Date : </p>
              <p className={`text-[0.7rem]`}>{invoice.date}</p>
            </div>
          </div>

          <table
            className={`w-[95%] m-auto border-2 border-[#000] rounded-md overflow-hidden text-[0.5rem] font-semibold`}>
            <thead className="bg-(--color-three) text-[#fff]">
              <tr>
                <th className={`p-1 text-left border-1 border-[#000]`}>
                  Description
                </th>
                <th className={`p-1 border-1 border-[#000]`}>Qty</th>
                <th className={`p-1 border-1 border-[#000]`}>Price</th>
                <th className={`p-1 border-1 border-[#000]`}>Total</th>
              </tr>
            </thead>
            <tbody>
              {invoice.items.map((i, idx) => (
                <tr
                  key={idx}
                  className={idx % 2 ? "bg-[#bcbcbc]" : "bg-[#f1f1f1]"}>
                  <td className={`p-1 border-1 border-[#000]`}>{i.desc}</td>
                  <td className={`p-1 text-center border-1 border-[#000]`}>
                    {i.qty}
                  </td>
                  <td className={`p-1 text-center border-1 border-[#000]`}>
                    {invoice.cur}
                    {i.price}
                  </td>
                  <td className={`p-1 text-center border-1 border-[#000]`}>
                    {invoice.cur}
                    {i.qty * i.price}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className={` mt-3 ml-2 py-1`}>
            <p className={`text-[1rem]`}>
              Total : {invoice.cur} {total}
            </p>
          </div>
          <div className={`mt-5 ml-2 p-1`}>
            <p className={`text-[1rem]`}>Preamble invoice :</p>
            <p className={`text-[0.7rem] ml-4 mr-4 mt-1 wrap-break-word`}>
              {invoice.preamble}
            </p>
          </div>
          <div className={`flex mx-2 mt-3 py-2 px-1 text-[0.7rem]`}>
            <p className="grow ">{invoice.phone}</p>
            <p className="grow ">{invoice.email}</p>
          </div>
        </div>
      )}

      {/* invoice template two */}
      {temp === "temp-two" && (
        <div className="w-full h-full bg-amber-50 ">
          <div className="flex">
            <h1 className="ml-3 mt-7 text-4xl text-[#b35555] ">Invoice</h1>
            <div className="block w-fit ml-auto mr-3 mt-3">
              <p className="text-[#b35555] text-[0.7rem] ml-2 mx-2">
                date : <br />
                <span className="text-black">{invoice.date}</span>
              </p>
              <p className="text-[#b35555] text-[0.7rem] ml-2 mx-2">
                Invoice number : <br />
                <span className="text-black">{invoice.invoiceNo}</span>
              </p>
            </div>
          </div>
          <div className="flex ">
            <div className="ml-3 mt-3 ">
              <p className="text-[#b35555] text-[0.7rem] ml-2 mx-2">
                invoice from : <span className="text-black">{invoice.invoiceFrom}</span>
              </p>
              <p className="text-[#b35555] text-[0.7rem] ml-2 mx-2">
                phone : <span className="text-black">{invoice.phone}</span>
              </p>
              <p className="text-[#b35555] text-[0.7rem] ml-2 mx-2">
                E-mail : <span className="text-black">{invoice.email}</span>
              </p>
            </div>
            <div className="ml-auto mr-3 mt-3 text-[0.7rem] text-[#b35555]">
              <p className="text-[#b35555] text-[0.7rem] ml-2 mx-2">
                invoice to :{" "}
                <span className="text-black">{invoice.invoiceTo}</span>
              </p>
            </div>
          </div>
          <div className="flex justify-center mt-3">
            <table className="w-[90%] text-left">
              <thead className="bg-[#fdcbbf] border-t-2 border-b-2">
                <tr>
                  <th className="p-1 text-[0.7rem] font-sans font-semibold ">
                    desc
                  </th>
                  <th className="p-1 text-[0.7rem] font-sans font-semibold ">
                    Qty
                  </th>
                  <th className="p-1 text-[0.7rem] font-sans font-semibold ">
                    Price
                  </th>
                  <th className="p-1 text-[0.7rem] font-sans font-semibold ">
                    Total
                  </th>
                </tr>
              </thead>
              <tbody className="border-b-2">
                {invoice.items.map((i, idx) => (
                  <tr key={idx} className={idx % 2 ? "" : ""}>
                    <td className="p-1 text-[0.7rem] font-sans ">{i.desc}</td>
                    <td className="p-1 text-[0.7rem] font-sans ">{i.qty}</td>
                    <td className="p-1 text-[0.7rem] font-sans ">
                      {i.price} {invoice.cur}
                    </td>
                    <td className="p-1 text-[0.7rem] font-sans ">
                      {i.qty * i.price}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="ml-auto w-fit mr-4 mt-3 text-[0.7rem] font-sans text-[#b35555]">
            <p className="pb-1">
              Total :{" "}
              <span className="text-black">
                {total} {invoice.cur}
              </span>
            </p>
            <p className="pb-1">
              Tax : <span className="text-black">0</span>
            </p>
            <p className="border-y-2 p-1 bg-[#fdcbbf] text-black">
              Sub Total :{" "}
              <span>
                {total} {invoice.cur}
              </span>
            </p>
          </div>
          <div className="mx-3 mt-5 border-0 rounded-md bg-[#fff6f6] p-2">
            <p className="text-[1rem] text-[#b35555] font-sans">
              About this invoice :{" "}
            </p>
            <p className="mx-2 mt-2 text-[0.7rem]">{invoice.preamble}</p>
          </div>
        </div>
      )}
    </>
  );
}

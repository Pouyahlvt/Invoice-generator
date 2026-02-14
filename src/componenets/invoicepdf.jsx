export default function InvoicePDF({ invoice, total, temp = "temp-two" }) {
  return (
    <>
      {temp === "temp-one" && (
        <div className="font-semibold">
          <h1 className={`font-bold text-4xl text-center pt-1`}>INVOICE</h1>
          <div className={`flex pt-5 h-20 w-full`}>
            <div
              className={`w-[35%] h-16 rounded-r-full bg-(--color-three) relative`}>
              <div
                className={`bg-[#fff] absolute border-2 border-(--color-three) rounded-full w-15 h-[98%] right-0`}></div>
            </div>
            <div className="flex justify-items-center grow  m-auto ">
              {" "}
              <p className={`m-auto text-[1.4rem]`}>{invoice.invoiceNo}</p>
            </div>
            <div
              className={`w-[35%] h-16 rounded-l-full bg-(--color-three) relative ml-auto`}>
              <div
                className={`bg-[#fff] absolute border-2 border-(--color-three) rounded-full w-15 h-[98%] left-0`}></div>
            </div>
          </div>
          <div
            className={`flex justify-between text-sm mb-4 font-semibold p-1`}>
            <div>
              <p className={`font-semibold text-[1.4rem] mt-2 ml-2`}>
                INVOICE FROM :{" "}
              </p>
              <p className={`ml-2 font-semibold text-[1.4rem]`}>
                {invoice.invoiceFrom}
              </p>
              <p className={`font-semibold text-[1.4rem] mt-2 ml-2`}>
                INVOICE TO :{" "}
              </p>
              <p className={`ml-2 font-semibold text-[1.4rem]`}>
                {invoice.invoiceTo}
              </p>
            </div>
            <div className="text-center">
              <p> </p>
            </div>
            <div className={`font-semibold mt-0 mr-2 p-1`}>
              <p className={`text-[1.4rem]`}>Date : </p>
              <p className={`text-[1.4rem]`}>{invoice.date}</p>
            </div>
          </div>

          <table
            className={`w-[95%] m-auto border-2 border-[#000] rounded-md overflow-hidden text-[1rem] font-semibold`}>
            <thead className="bg-(--color-three) text-[#fff]">
              <tr>
                <th className={`p-2 text-left border-1 border-[#000]`}>
                  Description
                </th>
                <th className={`p-2 border-1 border-[#000]`}>Qty</th>
                <th className={`p-2 border-1 border-[#000]`}>Price</th>
                <th className={`p-2 border-1 border-[#000]`}>Total</th>
              </tr>
            </thead>
            <tbody>
              {invoice.items.map((i, idx) => (
                <tr
                  key={idx}
                  className={idx % 2 ? "bg-[#bcbcbc]" : "bg-[#f1f1f1]"}>
                  <td className={`p-2 border-1 border-[#000]`}>{i.desc}</td>
                  <td className={`p-2 text-center border-1 border-[#000]`}>
                    {i.qty}
                  </td>
                  <td className={`p-2 text-center border-1 border-[#000]`}>
                    {invoice.cur}
                    {i.price}
                  </td>
                  <td className={`p-2 text-center border-1 border-[#000]`}>
                    {invoice.cur}
                    {i.qty * i.price}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className={` mt-15 ml-4 py-2`}>
            <p className={`text-[1.5rem]`}>
              Total : {invoice.cur} {total}
            </p>
          </div>
          <div className={`mt-20 ml-4 p-2`}>
            <p className={`text-[1px]`}>Preamble invoice :</p>
            <p className={`text-[1rem] ml-4 mr-4 mt-1 wrap-break-word`}>
              {invoice.preamble}
            </p>
          </div>
          <div className={`flex mx-4 mt-6 py-4 px-2`}>
            <p className="grow ">{invoice.phone}</p>
            <p className="grow ">{invoice.email}</p>
          </div>
        </div>
      )}

      {/* invoice template two */}
      {temp === "temp-two" && (
          <div className="w-[210mm] h-[297mm] bg-[#ffffff] ">
            <div className="flex">
              <h1 className="ml-10 mt-20 text-8xl text-[#b35555] ">Invoice</h1>
              <div className="block w-fit ml-auto mr-10 mt-10">
                <p className="text-[#b35555] text-xl ml-2 mx-2">
                  date : <br />
                  <span className="text-[#000000]">{invoice.date}</span>
                </p>
                <p className="text-[#b35555] text-xl ml-2 mx-2">
                  Invoice number : <br />
                  <span className="text-[#000000]">{invoice.invoiceNo}</span>
                </p>
              </div>
            </div>
            <div className="flex ">
              <div className="ml-10 mt-10 ">
                <p className="text-[#b35555] text-xl ml-2 mx-2">
                  invoice from :{" "}
                  <span className="text-[#000000]">pouya halavat</span>
                </p>
                <p className="text-[#b35555] text-xl ml-2 mx-2">
                  phone : <span className="text-[#000000]">{invoice.phone}</span>
                </p>
                <p className="text-[#b35555] text-xl ml-2 mx-2">
                  E-mail : <span className="text-[#000000]">{invoice.email}</span>
                </p>
              </div>
              <div className="ml-auto mr-10 mt-10 text-8xl text-[#b35555]">
                <p className="text-[#b35555] text-xl ml-2 mx-2">
                  invoice to :{" "}
                  <span className="text-[#000000]">{invoice.invoiceTo}</span>
                </p>
              </div>
            </div>
            <div className="flex justify-center mt-10">
              <table className="w-[90%] text-left">
                <thead className="bg-[#fdcbbf] border-t-2 border-b-2">
                  <tr>
                    <th className="p-2 text-2xl font-sans font-semibold ">
                      desc
                    </th>
                    <th className="p-2 text-2xl font-sans font-semibold ">
                      Qty
                    </th>
                    <th className="p-2 text-2xl font-sans font-semibold ">
                      Price
                    </th>
                    <th className="p-2 text-2xl font-sans font-semibold ">
                      Total
                    </th>
                  </tr>
                </thead>
                <tbody className="border-b-2">
                  {invoice.items.map((i, idx) => (
                    <tr key={idx} className={idx % 2 ? "" : ""}>
                      <td className="p-2 text-xl font-sans ">{i.desc}</td>
                      <td className="p-2 text-xl font-sans ">{i.Qty}</td>
                      <td className="p-2 text-xl font-sans ">{i.price}</td>
                      <td className="p-2 text-xl font-sans ">
                        {i.Qty * i.price}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="ml-auto w-fit mr-10 mt-7 text-xl font-sans text-[#b35555]">
              <p className="pb-2">
                Total : <span className="text-[#000000]">{total}</span>
              </p>
              <p className="pb-2">
                Tax : <span className="text-[#000000]">0</span>
              </p>
              <p className="border-y-2 p-2 bg-[#fdcbbf] text-[#000000]">
                Sub Total : <span>{total}</span>
              </p>
            </div>
            <div className="mx-10 mt-20 border-0 rounded-md bg-[#fffafa] p-4">
              <p className="text-xl text-[#b35555] font-sans">
                About this invoice :{" "}
              </p>
              <br />
              <p className="mx-2 mt-2 text-[1rem]">{invoice.preamble}</p>
            </div>
          </div>
      )}
    </>
  );
}

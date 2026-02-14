import { useState, useRef, useEffect } from "react";
import html2pdf from "html2pdf.js";
import InvoicePDF from "./invoicepdf";
import autoAnimate from "@formkit/auto-animate";
import { Delete } from "../../public/deleteComp";

export default function InvoiceForm({ invoice, dispatch }) {
  const [show, setShow] = useState(false);
  const itemsDiv = useRef(null);
  const formDiv = useRef(null);
  const invoiceRefe = useRef();

  const isShows = invoice.isShow;
  const total = invoice.items.reduce((sum, i) => sum + i.qty * i.price, 0);

  useEffect(() => {
    if (itemsDiv.current)
      autoAnimate(itemsDiv.current, { duration: 300, easing: "ease-in-out" });
  }, []);

  useEffect(() => {
    if (formDiv.current)
      autoAnimate(formDiv.current, { duration: 500, easing: "linear" });
  }, []);

  const downloadPdf = () => {
    html2pdf()
      .set({
        margin: 0,
        filename: `Invoice-${invoice.invoiceTo}-${invoice.invoiceNo}.jpg`,
        image: { type: "jpeg", quality: "0.98" },
        html2canvas: { scale: 2 },
        jsPDF: { unit: "in", format: "a4" },
      })
      .from(invoiceRefe.current)
      .save();
  };

  const inputClass =
    "block border-2 border-(--color-four) w-[70%] max-lg:w-[90%] h-[2.5rem] bg-(--color-four) rounded-md text-black font-semibold font-sans pl-1.5 m-4 focus:outline-none transition duratio-200 ease-in-out focus:translate-y-[-0.2rem]";

  const inputClasstwo = `${
    show ? "" : "hidden"
  } block border-2 border-(--color-four) w-[70%] max-lg:w-[90%] h-[2.5rem] bg-(--color-four) rounded-md text-black font-semibold font-sans pl-1.5 m-4 focus:outline-none transition duratio-200 ease-in-out focus:translate-y-[-0.2rem]`;

  return (
    <div
      ref={formDiv}
      className={`${
        invoice.isShow ? " max-lg:hidden max-lg:translate-x-[-80rem] " : ""
      }
       w-[55%] h-screen mb-0 right-0 bg-cover bg-fixed bg-[url(../backgroundgradthree.jpg)] 
      rounded-r-2xl border-r-2 max-lg:w-full max-lg:rounded-none 
      overflow-y-auto scrollbar-hide
        transition-discrete duration-200 `}>
      <div className="flex-col justify-center ">
        <div className="flex w-[95%] h-auto bg-[#f8f8f864] p-3 rounded-md mx-auto mt-10 max-sm:text-[0.6rem] max-lg:w-[98%]">
          <div className="grow w-[33%] ">
            {" "}
            <label className="font-semibold font-sans ml-3" htmlFor="date">
              Choose a date :
            </label>
            <input
              id="date"
              className={inputClass}
              type="date"
              placeholder=""
              value={invoice.date}
              onChange={(e) =>
                dispatch({
                  type: "Set-field",
                  field: "date",
                  value: e.target.value,
                })
              }
            />
          </div>
          <div className="grow w-[33%]">
            <label className="font-semibold font-sans ml-3" htmlFor="InvoiceNo">
              Invoice Number :{" "}
            </label>
            <input
              id="invoiceNo"
              className={inputClass}
              type="number"
              placeholder="invoice No"
              value={invoice.invoiceNo}
              onChange={(e) =>
                dispatch({
                  type: "Set-field",
                  field: "invoiceNo",
                  value: e.target.value,
                })
              }
            />
          </div>

          <div className="grow w-[33%]">
            <label className="font-semibold font-sans ml-3" htmlFor="cur">
              Currency :
            </label>
            <select
              className={inputClass}
              id="cur"
              name="cur"
              onChange={(e) =>
                dispatch({
                  type: "Set-field",
                  field: "cur",
                  value: e.target.value,
                })
              }>
              <option value="$">USD</option>
              <option className="font-serif" value="ریال">
                ریال
              </option>
              <option className="font-serif" value="تومان">
                تومان
              </option>

              <option value="£">EUR</option>
            </select>
          </div>
        </div>
        <div className="flex w-[95%] h-auto bg-[#f8f8f864] p-3 rounded-md mx-auto mt-10 max-sm:text-[0.6rem] max-lg:w-[98%]">
          <div className="grow">
            <label className="font-semibold font-sans ml-3" htmlFor="InvoiceTo">
              Invoice To :{" "}
            </label>
            <input
              id="invoiceTo"
              className={inputClass}
              type="text"
              placeholder="invoice To"
              value={invoice.invoiceTo}
              onChange={(e) =>
                dispatch({
                  type: "Set-field",
                  field: "invoiceTo",
                  value: e.target.value,
                })
              }
            />
          </div>
          <div className="grow">
            <label
              className="font-semibold font-sans ml-3"
              htmlFor="InvoiceFrom">
              Invoice from :{" "}
            </label>
            <input
              id="invoiceFrom"
              className={inputClass}
              type="text"
              placeholder="invoice To"
              value={invoice.invoiceFrom}
              onChange={(e) =>
                dispatch({
                  type: "Set-field",
                  field: "invoiceFrom",
                  value: e.target.value,
                })
              }
            />
          </div>
        </div>
        <br />
        <button
          onClick={() => setShow(!show)}
          className="text-white text-2xl border-2 border-[#282a50] max-lg:ml-2 rounded-md py-1 px-2 mt-5 mb-0 ml-4 bg-[#282a50] font-semibold transition-all duration-200 ease-in-out hover:translate-y-[-0.2rem] hover:shadow-2xl hover:text-[#175312]">
          {show ? "remove" : "add"} Phone and Email{" "}
        </button>
        <div
          ref={itemsDiv}
          className={`${
            show ? "" : "hidden"
          } flex w-[95%] h-auto bg-[#f8f8f864] p-3 rounded-md mx-auto mt-10 max-sm:text-[0.6rem] max-lg:w-[98%]`}>
          <div className="grow">
            <label className="font-semibold font-sans ml-3" htmlFor="email">
              Email :{" "}
            </label>
            <input
              id="email"
              className={inputClasstwo}
              type="email"
              placeholder="Email"
              value={invoice.email}
              onChange={(e) =>
                dispatch({
                  type: "Set-field",
                  field: "email",
                  value: e.target.value,
                })
              }
            />
          </div>

          <div className="grow">
            <label className="font-semibold font-sans ml-3" htmlFor="phone">
              Phone :{" "}
            </label>
            <input
              id="phone"
              className={inputClasstwo}
              type="text"
              placeholder="phone"
              value={invoice.phone}
              onChange={(e) =>
                dispatch({
                  type: "Set-field",
                  field: "phone",
                  value: e.target.value,
                })
              }
            />
          </div>
        </div>
        {/* this is Items section */}
        <div
          ref={itemsDiv}
          className="w-[95%] h-auto bg-[#f8f8f864] p-3 rounded-md mx-auto mt-10 max-sm:text-[0.6rem] max-lg:w-[98%]">
          <div
            className={`${
              invoice.items.length === 0
                ? "flex justify-center text-3xl font-semibold mx-auto max-sm:text-xl max-[23rem]:text-[1rem]"
                : "hidden"
            }`}>
            <br />
            No Items , Please add your items 🥹
          </div>
          {invoice.items.map((item, i) => (
            <div
              key={i}
              className="flex flex-row border-2 rounded-md border-black m-2 p-2 bg-[#282a50]">
              <div className="grow max-w-[20rem]">
                <label
                  className="font-semibold font-sans ml-3 text-[#e1e1e1]"
                  htmlFor="desc">
                  Description :{" "}
                </label>
                <br />
                <input
                  className="ml-3 max-lg:ml-2 bg-(--color-four) rounded-md border-2 border-black pl-2 font-semibold w-[95%] h-[2rem] focus:outline-none transition duratio-200 ease-in-out focus:translate-y-[-0.2rem]"
                  id="desc"
                  type="text"
                  placeholder="description"
                  value={item.desc}
                  onChange={(e) =>
                    dispatch({
                      type: "Update-items",
                      index: i,
                      field: "desc",
                      value: e.target.value,
                    })
                  }
                />
              </div>
              <div>
                <label
                  className="font-semibold font-sans ml-3 text-[#e1e1e1]"
                  htmlFor="qty">
                  Quantity :{" "}
                </label>
                <br />
                <input
                  className="ml-3 bg-(--color-four) rounded-md border-2 border-black pl-2 font-semibold w-[95%] h-[2rem] focus:outline-none transition duratio-200 ease-in-out focus:translate-y-[-0.2rem] "
                  id="qty"
                  type="number"
                  placeholder=""
                  value={item.qty}
                  onChange={(e) =>
                    dispatch({
                      type: "Update-items",
                      field: "qty",
                      index: i,
                      value: e.target.value,
                    })
                  }
                />
              </div>
              <div>
                <label
                  className="font-semibold font-sans ml-3 text-[#e1e1e1]"
                  htmlFor="price">
                  Price :{" "}
                </label>
                <br />
                <input
                  className="ml-3 bg-(--color-four) rounded-md border-2 border-black pl-2 font-semibold w-[95%] h-[2rem] focus:outline-none transition duratio-200 ease-in-out focus:translate-y-[-0.2rem]"
                  id="price"
                  type="number"
                  placeholder=""
                  value={item.price}
                  onChange={(e) =>
                    dispatch({
                      type: "Update-items",
                      field: "price",
                      index: i,
                      value: e.target.value,
                    })
                  }
                />
              </div>
              <div className="flex ml-5 items-end ml-auto">
                <button
                  className="p-0 "
                  onClick={() => dispatch({ type: "Remove-items", index: i })}>
                  <Delete />
                </button>
              </div>
            </div>
          ))}
        </div>
        <button
          className="text-white text-2xl border-2 border-[#282a50] max-lg:ml-2 rounded-md py-1 px-2 mt-5 mb-10 ml-4 bg-[#282a50] font-semibold transition-all duration-200 ease-in-out hover:translate-y-[-0.2rem] hover:shadow-2xl hover:text-[#175312]"
          onClick={() => dispatch({ type: "Add-items" })}>
          Add item
        </button>
        <br />
        <div className=" w-[95%] h-auto bg-[#f8f8f864] p-3 rounded-md mx-auto mt-10 max-sm:text-[0.6rem] max-lg:w-[98%]">
          <label className="font-semibold font-sans ml-3" htmlFor="preamble">
            preamble invoice :{" "}
          </label>
          <br />
          <textarea
            rows={10}
            cols={50}
            id="preamble"
            placeholder="Enter text here ..."
            className={`block border-2 border-(--color-four) wrap-break-word w-[90%] max-lg:w-[90%] h-[3rem] bg-(--color-four) rounded-md text-black font-semibold font-sans pl-4 p-2 mx-auto my-4 focus:outline-none transition duratio-200 ease-in-out focus:translate-y-[-0.2rem]`}
            onChange={(e) =>
              dispatch({
                type: "Set-field",
                field: "preamble",
                value: e.target.value,
              })
            }></textarea>
        </div>
        <div className="flex justify-center text-3xl font-semibold w-full mt-7.5 max-lg:hidden">
          <p className="text-transparent bg-clip-text bg-gradient-to-tr from-[#1d3568] to-[#020b20] p-1">
            Have a good busines{" "}
          </p>
          <span>💸</span>
        </div>
        <div className="flex justify-center gap-20 max-sm:gap-7 bg-[#ffffff60] w-[95%] h-[10rem] items-center mx-auto border-2 rounded-md lg:hidden my-10">
          <button
            onClick={() => {
              dispatch({
                type: "Is-show",
                value: !isShows,
              });
            }}
            className="w-[30%] h-[35%] text-white bg-[#282a50] text-center font-bold border-2 border-[#282a50] rounded-md  transition-all duration-300 ease-in-out hover:translate-y-[-0.2rem] hover:shadow-2xl">
            Show
          </button>
          <button
            onClick={downloadPdf}
            className="w-[30%] h-[35%] text-white bg-[#282a50] text-center font-bold border-2 border-[#282a50] rounded-md  transition-all duration-200 ease-in-out hover:translate-y-[-0.2rem] hover:shadow-2xl">
            Download
          </button>
        </div>

        {/*  ADDRESS THINGS
        
        <div className="w-[50%] ml-0">
          <label className="font-semibold font-sans ml-3" htmlFor="address">
            Address :{" "}
          </label>
          <input
            id="address"
            className={inputClass}
            type="text"
            placeholder="address"
            value={invoice.address}
            onChange={(e) =>
              dispatch({
                type: "Set-field",
                field: "address",
                value: e.target.value,
              })
            }
          /> 
        </div>*/}
        <div className="hidden">
          <div ref={invoiceRefe} className="bg-[#fff]">
            <InvoicePDF invoice={invoice} total={total} />
          </div>
        </div>
      </div>
    </div>
  );
}

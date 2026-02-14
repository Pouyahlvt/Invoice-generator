import { useState } from "react";
import { useNavigate } from "react-router-dom";
import InvoicePreWeb from "./invoicepreweb";
export default function TempsPage() {
  const navigate = useNavigate();
  const [temp, setTemp] = useState("temp-one");
  const total = 100;
  const invoice = {
    invoiceNo: "10000",
    invoiceTo: "Leonard",
    date: `1/28/2026`,
    cur: "$",
    email: "leonard@gmail.com",
    phone: "001 999888777",
    preamble: "This is for seeing template and my fun 😁",
    items: [{ desc: "Vodka", qty: 10, price: 10 }],
  };

  return (
    <div className="flex flex-wrap justify-center w-full h-full bg-cover bg-[url(../bggthree.jpg)] ">
      <div className="flex flex-wrap max-sm:bg-transparent max-sm:border-0  justify-center m-10 mb-[10rem] h-auto w-[95%] p-5 border-2 rounded-xl bg-[#ffdbdb9a] gap-15">
        <div
          className={`${temp === "temp-one" ? "relative m5 rounded-xl p-[3px] border-0 rounded-md bg-gradient-to-r from-[#f84a00] via-[#5a0101] to-[#f55555] bg-[length:300%_300%] animate-border" : ""}`}>
          <div
            onClick={() => {
              setTemp("temp-one");
            }}
            className="w-[100mm] max-lg:w-[80mm] min-w-[70mm] h-[130mm] max-lg:h-[110mm] overflow-auto scrollbar-hide bg-[#ffffff] border-2 rounded-md p-1 transition-all ease-in-out duration-500 hover:shadow-xl/50 shadow-xl/20">
            {<InvoicePreWeb invoice={invoice} total={total} temp="temp-one" />}
          </div>
        </div>
        <div
          className={`${temp === "temp-two" ? "relative m5 rounded-xl p-[3px] border-0 rounded-md bg-gradient-to-r from-[#f84a00] via-[#5a0101] to-[#f55555] bg-[length:300%_300%] animate-border" : ""}`}>
          <div
            onClick={() => {
              setTemp("temp-two");
            }}
            className="w-[100mm] max-lg:w-[80mm] min-w-[70mm] h-[130mm] max-lg:h-[110mm] overflow-auto scrollbar-hide bg-[#ffffff] border-2 rounded-md p-1 transition-all ease-in-out duration-500 hover:shadow-xl/50 shadow-xl/20">
            {<InvoicePreWeb invoice={invoice} total={total} temp="temp-two" />}
          </div>
        </div>
      </div>
      <div className="fixed w-full bottom-2 bg-transparent">
        <div className="flex mx-auto bg-[#680707e5] w-[50%] min-w-70 h-[7rem] border-0 rounded-2xl ">
          <button
            onClick={() => {
              navigate("/generating", { state: temp });
            }}
            className="mx-auto my-auto max-sm:text-xl border-0 rounded-xl bg-[#f4aa98c9] text-2xl font-semibold font-sans p-4 shadow-[#2d0606] shadow-xl/20 transition-all ease-in-out duration-500 hover:text-[#fefefe] ">
            Let's generating
          </button>
        </div>
      </div>
    </div>
  );
}

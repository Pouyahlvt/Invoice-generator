import { useRef, useEffect } from "react";
import html2pdf from "html2pdf.js";
import InvoicePDF from "./invoicepdf";
import InvoicePreWeb from "./invoicepreweb";
import autoAnimate from "@formkit/auto-animate";

export default function InvoicePreview({ invoice, dispatch , temp = "temp-two"}) {
  const invoiceRef = useRef();
  const previewdiv = useRef(null);
  const total = invoice.items.reduce((sum, i) => sum + i.qty * i.price, 0);

  useEffect(() => {
    if (previewdiv.current)
      autoAnimate(previewdiv.current, { duration: 500, easing: "ease-in-out" });
  }, []);

  const downloadPdf = () => {
    html2pdf()
      .set({
        margin: 0,
        filename: `Invoice-${invoice.invoiceTo}-${invoice.invoiceNo}.pdf`,
        image: { type: "jpeg", quality: "0.98" },
        html2canvas: { scale: 2 },
        jsPDF: { unit: "in", format: "a4" },
      })
      .from(invoiceRef.current)
      .save();
  };

  return (
    <div
      ref={previewdiv}
      className={`w-[45%] h-screen justify-items-center transition-all duration-500 max-lg:fixed  max-lg:w-full max-lg:bg-gradient-to-b from-[#142347]  to-[#538bda] ${
        invoice.isShow
          ? " "
          : "max-lg:hidden"
      }`}>
      <div className="hidden">
        <div ref={invoiceRef} className="bg-[#fff]">
          <InvoicePDF invoice={invoice} total={total} temp={temp}/>
        </div>
      </div>
      <div className="bg-white rounded-md shadow-4xl w-[105mm] mt-15 max-w-[19.2rem] h-[118mm] overflow-y-auto scrollbar-hide">
        <InvoicePreWeb invoice={invoice} total={total} temp={temp}/>
      </div>
      <div className="flex gap-5">
        <button
          onClick={downloadPdf}
          className="bg-[#092b5e] max-lg:text-xl text-3xl rounded-md transition duration-200 ease-in-out hover:-translate-y-0.5 hover:shadow-2xl text-[#fff] font-semibold font-sans p-2 mx-auto mt-10 bottom-5">
          Download
        </button>
        <button
          onClick={() => {
            dispatch({
              type: "Is-show",
              value: !invoice.isShow,
            });
          }}
          className={`bg-[#092b5e] lg:hidden max-lg:text-xl text-3xl rounded-md transition duration-200 ease-in-out hover:-translate-y-0.5 hover:shadow-2xl text-[#fff] font-semibold font-sans p-2 mx-auto mt-10 bottom-5`}>
          Back form
        </button>
      </div>
    </div>
  );
}

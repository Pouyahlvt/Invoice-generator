import { useReducer } from "react";
import { intiliant, invoiceReducer } from "./invoiceReducer";
import InvoiceForm from "./invoiceForm";
import InvoicePreview from "./invoicePreview";
import EnterPage from "./enterpage";
import { useLocation } from "react-router-dom";

export function Generatepage() {
  const location = useLocation();
  const [invoice, dispatch] = useReducer(invoiceReducer, intiliant);
  const temp = location.state
  return (
    <>
      <div
        className={`flex bg-gradient-to-b from-[#142347]  to-[#538bda] transition-all duration-900 ease-in-out ${invoice.firstPage ? "hidden" : ""}`}>
        <InvoiceForm invoice={invoice} dispatch={dispatch} />
        <InvoicePreview invoice={invoice} dispatch={dispatch} temp={temp}/>
      </div>
    </>
  );
}

export function Homepage() {
  return (
    <div className={``}>
      <EnterPage />
    </div>
  );
}

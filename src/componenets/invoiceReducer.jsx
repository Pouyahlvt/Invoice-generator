export function invoiceReducer(state, action) {
  switch (action.type) {
    case "Set-field":
      return {
        ...state,
        [action.field]: action.value,
      };
    case "Add-items":
      return {
        ...state,
        items: [...state.items, { id: 0, desc: "", qty: 0, price: 0 }],
      };
    case "Update-items":
      return {
        ...state,
        items: state.items.map((item, i) =>
          i === action.index ? { ...item, [action.field]: action.value } : item
        ),
      };
    case "Remove-items":
      return {
        ...state,
        items: state.items.filter((_, i) => i !== action.index),
      };

      case "Is-show":
        return {
          ...state,
          isShow : action.value,
        };
      
    default:
      throw new Error(` Unhandeled action: ${action.type}`);
  }
}

const Today = new Date().toISOString().split("T")[0];
let today = new Date().toISOString().split("T")[0]; 

export const intiliant = {
  isShow: false,
  invoiceNo: "",
  invoiceTo: "",
  invoiceFrom: "",
  date: `${today}`,
  cur: "$",
  email: "",
  phone: "",
  address: "",
  preamble: ``,
  items: [{ desc: "aluminiom", qty: 1, price: 20 }],
  
};

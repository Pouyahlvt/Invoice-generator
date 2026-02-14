import { useNavigate } from "react-router-dom";

export default function EnterPage() {
  const navigate = useNavigate()
    const classp = "text-center text-[0.8rem] text-[#b2b2b2] max-lg:text-[0.5rem] max-sm:text-[0.4rem]"
  return (
    <div className={`bg-gradient-to-b from-[#142347]  to-[#538bda] w-full h-screen`}>
      <h1
        className="text-7xl max-lg:text-5xl max-sm:text-3xl font-bold text-center mb-7.5 pt-30 bg-gradient-to-r from-[#d90bd9] via-[#ca500a] to-[#02e5f5] bg-clip-text 
      text-transparent font-sans">
        INVOICE GENERATOR
      </h1>
      <p className={classp}>
        Wellcome , I hope you have a good day , here is a simple website that i
        update this every day
      </p>
      <p className={classp}>
        here you can generate your invoice and see the result imedietly, and it
        help you to create profesinal ivoice
      </p>
      <p className={classp}>
        you can create your invoice in some limited template we add custome
        template with AI too soon
      </p>
      <p className={classp}>
        you can send your feedback at the bottom of this page. i am a new
        developer.
      </p>
      <p className={classp}>
        this create by React and Tailwind css .
      </p>

      <div className="flex w-full">
        <button
        onClick={() => {
          navigate("/temppage")
        }} 
        className="text-3xl text-white text-ceneter mt-10 mx-auto pl-4 pr-6 py-2 border-2 rounded-md transition-all duration-300 bg-[#b5b5b595] hover:bg-[#ffffff25]">
          <p className="transition-all duration-300 hover:translate-x-1 px-1">
            Let's Generate →
          </p>
        </button>
      </div>
    </div>
  );
}

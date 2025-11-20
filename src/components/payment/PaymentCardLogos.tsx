import visaLogo from "@/assets/payment/visa-logo.png";
import madaLogo from "@/assets/payment/mada-logo.png";

export default function PaymentCardLogos() {
  return (
    <div className="flex items-center gap-4 mb-4">
      {/* Visa Logo */}
      <div className="h-6 w-auto flex items-center">
        <img src={visaLogo} alt="Visa" className="h-5 w-auto opacity-85 brightness-150" />
      </div>

      {/* Mastercard Logo */}
      <div className="h-6 w-auto flex items-center">
        <svg 
          className="h-5 opacity-85" 
          viewBox="0 0 131.39 86.9" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="41.5" cy="43.45" r="35.45" fill="#EB001B"/>
          <circle cx="89.89" cy="43.45" r="35.45" fill="#F79E1B"/>
          <path d="M65.7 21.3c-6.3 5.6-10.3 13.8-10.3 22.9s4 17.3 10.3 22.9c6.3-5.6 10.3-13.8 10.3-22.9s-4-17.3-10.3-22.9z" fill="#FF5F00"/>
        </svg>
      </div>

      {/* Mada Logo */}
      <div className="h-6 w-auto flex items-center">
        <img src={madaLogo} alt="Mada" className="h-5 w-auto opacity-85 brightness-110" />
      </div>
    </div>
  );
}

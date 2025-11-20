import visaLogo from "@/assets/payment/visa-logo.png";

export default function PaymentCardLogos() {
  return (
    <div className="flex items-center gap-3 mb-4">
      {/* Visa Logo */}
      <div className="h-6 w-auto bg-white rounded px-2 py-1 flex items-center opacity-90">
        <img src={visaLogo} alt="Visa" className="h-4 w-auto" />
      </div>

      {/* Mastercard Logo */}
      <div className="h-6 w-auto bg-white rounded px-2 py-1 flex items-center opacity-90">
        <svg 
          className="h-4" 
          viewBox="0 0 131.39 86.9" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="41.5" cy="43.45" r="35.45" fill="#EB001B"/>
          <circle cx="89.89" cy="43.45" r="35.45" fill="#F79E1B"/>
          <path d="M65.7 21.3c-6.3 5.6-10.3 13.8-10.3 22.9s4 17.3 10.3 22.9c6.3-5.6 10.3-13.8-10.3-22.9s-4-17.3-10.3-22.9z" fill="#FF5F00"/>
        </svg>
      </div>

      {/* Mada Logo */}
      <div className="h-6 w-auto bg-white rounded px-2 py-1 flex items-center opacity-90">
        <svg 
          className="h-4" 
          viewBox="0 0 80 30" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <text x="2" y="20" fontFamily="Arial, sans-serif" fontSize="16" fontWeight="bold" fill="#1E1E1E">mada</text>
          <circle cx="70" cy="15" r="7" fill="none" stroke="#4CAF50" strokeWidth="2"/>
          <path d="M67 15.5l2 2 4-5" stroke="#4CAF50" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
    </div>
  );
}

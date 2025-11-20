export default function PaymentCardLogos() {
  return (
    <div className="flex items-center gap-3 mb-4">
      {/* Visa Logo */}
      <div className="h-6 w-auto bg-white rounded px-2 py-1 flex items-center opacity-90">
        <svg 
          className="h-4" 
          viewBox="0 0 120 40" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M48.7 13.2l-7.5 18.6h-7.2L28.7 17c-.4-1.5-.7-2-1.9-2.6-1.9-1-5.2-1.9-8-2.5l.2-1.2h13.8c1.8 0 3.4 1.2 3.8 3.3l3.5 18.5 8.6-21.8h7.5v.5zM92 31.8h6.9L93.2 13.2h-6.1c-1.4 0-2.6.8-3.1 2l-10.9 17.6h7.5l1.5-4.1h9.1l.8 4.1zM82.3 23l3.7-10.2 2.2 10.2h-5.9zM73 18.8c0-4.8-6.7-5.1-6.6-7.3 0-0.7.6-1.4 2-1.6 0.7 0 2.6-.1 4.7.8l.8-4c-1.1-.4-2.5-.8-4.3-.8-7.1 0-12 3.8-12 9.2 0 4 3.6 6.2 6.3 7.5 2.8 1.4 3.8 2.3 3.8 3.5 0 1.8-2.1 2.6-4.1 2.7-3.5 0-5.3-.9-6.8-1.6l-1.2 5.5c1.6.7 4.4 1.4 7.4 1.4 7.5 0 12.4-3.7 12.4-9.3h-.4zM20.5 13.2L5.5 31.8H0L7.5 15.4c.4-.9.5-1.2 1.6-1.6 1.7-.7 4.4-1.3 6.8-1.7l.3.9h4.3z" fill="#1434CB"/>
        </svg>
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
          <path d="M65.7 21.3c-6.3 5.6-10.3 13.8-10.3 22.9s4 17.3 10.3 22.9c6.3-5.6 10.3-13.8 10.3-22.9s-4-17.3-10.3-22.9z" fill="#FF5F00"/>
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

export default function PaymentCardLogos() {
  return (
    <div className="flex items-center gap-3 mb-4">
      {/* Visa Logo */}
      <svg 
        className="h-5 opacity-85" 
        viewBox="0 0 48 32" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect width="48" height="32" rx="4" fill="#1434CB"/>
        <path d="M20.5 11h-3.2l-2 10h2l2-10zm6.6 6.5l1.1-3 .6 3h-1.7zm2.3 3.5h1.9l-1.7-10h-1.7c-.4 0-.7.2-.9.6l-3 7.2h2.1l.4-1.1h2.6l.3 1.3zm-6.5-3.3c0-2.6-3.6-2.7-3.6-3.9 0-.4.4-.8 1.2-.9.4 0 1.5-.1 2.8.5l.5-2.3c-.7-.2-1.6-.5-2.7-.5-2.3 0-3.9 1.2-3.9 2.9 0 1.3 1.1 2 2 2.4.9.5 1.2.8 1.2 1.2 0 .6-.8.9-1.5.9-1.3 0-2-.2-3-.7l-.5 2.4c.7.3 2 .6 3.3.6 2.4.1 4-.9 4-3.6zm-11.4-6.7l-3.7 10h-2.1l-1.8-7c-.1-.4-.2-.5-.6-.7-.6-.3-1.6-.6-2.5-.8l.1-.4h4.3c.6 0 1.1.4 1.2 1l1.1 5.9 2.7-6.9h2.3z" fill="white"/>
      </svg>

      {/* Mastercard Logo */}
      <svg 
        className="h-5 opacity-85" 
        viewBox="0 0 48 32" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect width="48" height="32" rx="4" fill="#000000"/>
        <circle cx="19" cy="16" r="8" fill="#EB001B"/>
        <circle cx="29" cy="16" r="8" fill="#F79E1B"/>
        <path d="M24 21.5c1.5-1.3 2.5-3.3 2.5-5.5s-1-4.2-2.5-5.5c-1.5 1.3-2.5 3.3-2.5 5.5s1 4.2 2.5 5.5z" fill="#FF5F00"/>
      </svg>

      {/* Mada Logo */}
      <svg 
        className="h-5 opacity-85" 
        viewBox="0 0 48 32" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect width="48" height="32" rx="4" fill="#1E1E1E" stroke="#404040" strokeWidth="0.5"/>
        <path d="M10 12h2.5l2 6 2-6h2.5l-3.2 8h-2.6l-3.2-8zm12.8 0h2.3l3.2 8h-2.5l-.5-1.4h-3.2l-.5 1.4h-2.4l3.6-8zm.8 2.5l-.9 2.8h1.8l-.9-2.8zm7.9-2.5h4.5v1.8h-2.2v1.2h2v1.7h-2v1.5h2.2v1.8h-4.5v-8z" fill="#FFFFFF"/>
        <circle cx="38" cy="16" r="3.5" fill="none" stroke="#4CAF50" strokeWidth="1.5"/>
        <path d="M36.5 16.5l1 1 2-2.5" stroke="#4CAF50" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </div>
  );
}

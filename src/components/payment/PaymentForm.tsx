import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import PaymentCardLogos from "./PaymentCardLogos";

export default function PaymentForm() {
  const [formData, setFormData] = useState({
    cardNumber: "",
    nameOnCard: "",
    expiryDate: "",
    cvv: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Payment submitted:", formData);
    toast.success("Booking confirmed!");
  };

  return (
    <div className="bg-luxury-card border border-border rounded-xl p-8">
      <h2 className="text-2xl font-bold mb-2">Payment Details</h2>
      <p className="text-muted-foreground mb-6">
        Enter your payment information to complete the booking
      </p>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <Label htmlFor="cardNumber">Card Number *</Label>
          <PaymentCardLogos />
          <Input
            id="cardNumber"
            type="text"
            placeholder="1234 5678 9012 3456"
            value={formData.cardNumber}
            onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })}
            className="bg-luxury-input border-border"
            maxLength={19}
            required
          />
        </div>

        <div>
          <Label htmlFor="nameOnCard">Name on Card *</Label>
          <Input
            id="nameOnCard"
            type="text"
            placeholder="Enter name as shown on card"
            value={formData.nameOnCard}
            onChange={(e) => setFormData({ ...formData, nameOnCard: e.target.value })}
            className="bg-luxury-input border-border mt-2"
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="expiryDate">Expiry Date *</Label>
            <Input
              id="expiryDate"
              type="text"
              placeholder="MM/YY"
              value={formData.expiryDate}
              onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
              className="bg-luxury-input border-border mt-2"
              maxLength={5}
              required
            />
          </div>

          <div>
            <Label htmlFor="cvv">CVV *</Label>
            <Input
              id="cvv"
              type="text"
              placeholder="123"
              value={formData.cvv}
              onChange={(e) => setFormData({ ...formData, cvv: e.target.value })}
              className="bg-luxury-input border-border mt-2"
              maxLength={4}
              required
            />
          </div>
        </div>

        <Button 
          type="submit" 
          size="lg"
          className="w-full bg-luxury-purple hover:bg-luxury-purple-dark text-white"
        >
          Complete Booking
        </Button>
      </form>
    </div>
  );
}

import React, { useState } from "react";
import { X, CheckCircle2, Heart, ShieldCheck, Sparkles } from "lucide-react";
import type { Pet } from "@/data/pets";

interface AdoptModalProps {
  pet: Pet | null;
  onClose: () => void;
  onSubmitSuccess?: (application: any) => void;
}

export function AdoptModal({ pet, onClose, onSubmitSuccess }: AdoptModalProps) {
  const [step, setStep] = useState<"form" | "success">("form");
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    homeType: "House",
    experience: "Experienced Pet Owner",
    message: "",
  });

  if (!pet) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep("success");
    onSubmitSuccess?.({
      id: Date.now().toString(),
      pet,
      applicant: formData,
      submittedAt: new Date().toISOString(),
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-lg overflow-hidden rounded-3xl bg-card border border-border shadow-2xl transition-all">
        {/* Header Bar */}
        <div className="flex items-center justify-between border-b border-border px-6 py-4 bg-muted/30">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-primary" />
            <h3 className="text-base font-bold text-foreground">
              {step === "form" ? `Adoption Application for ${pet.name}` : "Application Submitted!"}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground transition"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {step === "form" ? (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            {/* Pet Preview Banner */}
            <div className="flex items-center gap-3 p-3 rounded-2xl bg-secondary/50 border border-border/60">
              <img
                src={pet.image}
                alt={pet.name}
                className="h-12 w-12 rounded-xl object-cover"
              />
              <div>
                <h4 className="text-sm font-bold text-foreground">{pet.name}</h4>
                <p className="text-xs text-muted-foreground">{pet.breed} • {pet.age}</p>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-foreground uppercase tracking-wider mb-1">Full Name</label>
              <input
                type="text"
                required
                placeholder="e.g. Eleanor Vance"
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                className="w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-foreground uppercase tracking-wider mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="eleanor@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-foreground uppercase tracking-wider mb-1">Phone Number</label>
                <input
                  type="tel"
                  required
                  placeholder="+1 (555) 000-0000"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-foreground uppercase tracking-wider mb-1">Home Environment</label>
                <select
                  value={formData.homeType}
                  onChange={(e) => setFormData({ ...formData, homeType: e.target.value })}
                  className="w-full rounded-xl border border-input bg-background px-3 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option>Single Family House</option>
                  <option>Apartment / Condo</option>
                  <option>Sanctuary Estate</option>
                  <option>Country Farm</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-foreground uppercase tracking-wider mb-1">Pet Experience</label>
                <select
                  value={formData.experience}
                  onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                  className="w-full rounded-xl border border-input bg-background px-3 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option>Experienced Pet Owner</option>
                  <option>First-Time Owner</option>
                  <option>Experienced Mythic Handler</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-foreground uppercase tracking-wider mb-1">Why do you want to adopt {pet.name}?</label>
              <textarea
                rows={3}
                required
                placeholder={`Share why ${pet.name} would be loved in your home...`}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div className="pt-2 flex justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="rounded-full border border-border bg-background px-4 py-2 text-xs font-semibold text-foreground hover:bg-muted transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-full bg-primary px-6 py-2 text-xs font-bold text-primary-foreground hover:opacity-90 shadow-md transition"
              >
                Submit Application
              </button>
            </div>
          </form>
        ) : (
          <div className="p-8 text-center space-y-4">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-300">
              <CheckCircle2 className="h-10 w-10" />
            </div>
            <h4 className="text-xl font-black text-foreground">Application Received!</h4>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-sm mx-auto">
              Thank you, <span className="font-semibold text-foreground">{formData.fullName}</span>! Caretaker <span className="font-semibold text-foreground">{pet.caretaker.name}</span> will review your application for <span className="font-semibold text-foreground">{pet.name}</span> within 24 hours.
            </p>
            <div className="pt-4">
              <button
                type="button"
                onClick={onClose}
                className="rounded-full bg-primary px-8 py-2.5 text-xs font-bold text-primary-foreground hover:opacity-90 shadow-md transition"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

import React, { useState } from "react";

export function AdoptModal({ pet, onClose }) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    adopterName: "",
    email: "",
    phone: "",
    housingType: "House",
    experience: "Experienced Owner",
    notes: "",
  });

  if (!pet) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-md animate-fade-in overflow-y-auto"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-lg rounded-[36px] bg-white dark:bg-stone-900 p-6 sm:p-8 shadow-2xl transition-all border-0"
      >
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-[#FEF9C3] dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-[#F59E0B] hover:text-white transition"
        >
          <i className="fa-solid fa-xmark text-sm"></i>
        </button>

        {submitted ? (
          <div className="py-8 text-center space-y-4 font-display">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#FEF9C3] text-[#F59E0B] text-3xl shadow-xs">
              <i className="fa-solid fa-circle-check"></i>
            </div>
            <h3 className="text-2xl font-extrabold text-stone-900 dark:text-white">Inquiry Submitted!</h3>
            <p className="text-xs text-stone-600 dark:text-stone-300 font-body font-medium max-w-sm mx-auto leading-relaxed">
              Thank you, <strong className="text-[#F59E0B]">{formData.adopterName}</strong>! {pet.caretaker.name} will reach out to you within 24 hours to arrange your 30-minute dialogue.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-4 bg-[#F59E0B] text-white px-8 py-3 rounded-full text-xs font-extrabold hover:bg-amber-600 shadow-md transition"
            >
              Done & Return
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex items-center gap-4 border-b border-stone-100 dark:border-stone-800 pb-4">
              <img
                src={pet.image}
                alt={pet.name}
                className="h-14 w-14 rounded-2xl object-cover shadow-xs border-2 border-[#F59E0B]"
              />
              <div>
                <span className="font-display text-[10px] font-bold text-[#F59E0B] uppercase">Adoption Application</span>
                <h3 className="font-display font-extrabold text-xl text-stone-900 dark:text-white">Adopt {pet.name}</h3>
                <p className="font-body text-xs text-stone-500 font-medium">{pet.breed} • {pet.distance}</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 font-body text-xs">
              <div>
                <label className="block font-display font-bold text-stone-700 dark:text-stone-300 mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Alex Morgan"
                  value={formData.adopterName}
                  onChange={(e) => setFormData({ ...formData, adopterName: e.target.value })}
                  className="w-full rounded-2xl bg-[#FEF9C3] dark:bg-stone-800 p-3 font-body text-stone-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#F59E0B] border-0"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-display font-bold text-stone-700 dark:text-stone-300 mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="alex@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full rounded-2xl bg-[#FEF9C3] dark:bg-stone-800 p-3 text-stone-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#F59E0B] border-0"
                  />
                </div>
                <div>
                  <label className="block font-display font-bold text-stone-700 dark:text-stone-300 mb-1">Phone Number</label>
                  <input
                    type="tel"
                    required
                    placeholder="+1 (555) 000-0000"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full rounded-2xl bg-[#FEF9C3] dark:bg-stone-800 p-3 text-stone-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#F59E0B] border-0"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-display font-bold text-stone-700 dark:text-stone-300 mb-1">Home Environment</label>
                  <select
                    value={formData.housingType}
                    onChange={(e) => setFormData({ ...formData, housingType: e.target.value })}
                    className="w-full rounded-2xl bg-[#FEF9C3] dark:bg-stone-800 p-3 text-stone-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#F59E0B] border-0 cursor-pointer"
                  >
                    <option value="House">Single Family House</option>
                    <option value="Apartment">Apartment / Condo</option>
                    <option value="Sanctuary">Sanctuary Enclosure</option>
                  </select>
                </div>
                <div>
                  <label className="block font-display font-bold text-stone-700 dark:text-stone-300 mb-1">Pet Experience</label>
                  <select
                    value={formData.experience}
                    onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                    className="w-full rounded-2xl bg-[#FEF9C3] dark:bg-stone-800 p-3 text-stone-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#F59E0B] border-0 cursor-pointer"
                  >
                    <option value="First Time">First-Time Pet Parent</option>
                    <option value="Experienced Owner">Experienced Owner</option>
                    <option value="Professional Caretaker">Professional Caretaker</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-display font-bold text-stone-700 dark:text-stone-300 mb-1">Notes for Caretaker ({pet.caretaker.name})</label>
                <textarea
                  rows="2"
                  placeholder="Tell us about your home and why you'd love to adopt..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full rounded-2xl bg-[#FEF9C3] dark:bg-stone-800 p-3 text-stone-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#F59E0B] border-0 resize-none"
                ></textarea>
              </div>

              <div className="pt-2 flex items-center justify-end gap-3 font-display">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-2.5 rounded-full text-xs font-bold text-stone-500 hover:text-stone-900"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-[#F59E0B] text-white px-7 py-2.5 rounded-full text-xs font-extrabold hover:bg-amber-600 transition shadow-md flex items-center gap-1.5"
                >
                  <i className="fa-solid fa-paper-plane text-xs"></i>
                  <span>Submit Application</span>
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

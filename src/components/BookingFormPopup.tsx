import { useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

// ─── Replace these three values after setting up EmailJS ───
const EMAILJS_SERVICE_ID  = "service_ym9i5os";
const EMAILJS_TEMPLATE_ID = "template_fxgeyln";
const EMAILJS_PUBLIC_KEY  = "sHTA8gQhAWPNtF8Gn";
// ────────────────────────────────────────────────────────────

interface FormData {
  name: string;
  address: string;
  dob: string;
  relation: string;
  relationName: string;
  dateOfMarriage: string;
  isMarried: boolean;
  aadhaarMode: "photo" | "number";
  aadhaarPhoto: File | null;
  aadhaarNumber: string;
  panMode: "photo" | "number";
  panPhoto: File | null;
  panNumber: string;
}

interface Props {
  externalOpen?: boolean;
  onClose?: () => void;
}

export default function BookingFormPopup({ externalOpen, onClose }: Props = {}) {
  const [open, setOpen] = useState(externalOpen ?? true);

  // sync with external control (e.g. Book Now page re-opens the form)
  if (externalOpen !== undefined && externalOpen !== open) {
    setOpen(externalOpen);
  }

  const handleClose = (val: boolean) => {
    setOpen(val);
    if (!val) onClose?.();
  };
  const [form, setForm] = useState<FormData>({
    name: "",
    address: "",
    dob: "",
    relation: "son",
    relationName: "",
    dateOfMarriage: "",
    isMarried: false,
    aadhaarMode: "photo",
    aadhaarPhoto: null,
    aadhaarNumber: "",
    panMode: "photo",
    panPhoto: null,
    panNumber: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const aadhaarInputRef = useRef<HTMLInputElement>(null);
  const panInputRef = useRef<HTMLInputElement>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    if (type === "checkbox") {
      setForm((prev) => ({ ...prev, [name]: (e.target as HTMLInputElement).checked }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleFileChange = (field: "aadhaarPhoto" | "panPhoto") => (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    setForm((prev) => ({ ...prev, [field]: file }));
  };

  // Compress image to a small JPEG and return as base64 data URL
  const compressImage = (file: File, maxPx = 500, quality = 0.3): Promise<string> =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = reject;
      reader.onload = (e) => {
        const img = new Image();
        img.onerror = reject;
        img.onload = () => {
          const scale = Math.min(1, maxPx / img.width, maxPx / img.height);
          const canvas = document.createElement("canvas");
          canvas.width  = Math.round(img.width  * scale);
          canvas.height = Math.round(img.height * scale);
          canvas.getContext("2d")!.drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL("image/jpeg", quality));
        };
        img.src = e.target!.result as string;
      };
      reader.readAsDataURL(file);
    });

  const buildParams = async (withImages: boolean) => {
    const imageTag = (src: string, name: string) =>
      `<img src="${src}" alt="${name}" style="max-width:460px;width:100%;border:1px solid #e5e7eb;border-radius:8px;"/>`;

    const aadhaarHtml = form.aadhaarMode === "number"
      ? `<strong>Aadhaar Number:</strong> ${form.aadhaarNumber}`
      : form.aadhaarPhoto && withImages
        ? imageTag(await compressImage(form.aadhaarPhoto), form.aadhaarPhoto.name)
        : form.aadhaarPhoto
          ? `<em>Image uploaded (sent separately): ${form.aadhaarPhoto.name}</em>`
          : "Not provided";

    const panHtml = form.panMode === "number"
      ? `<strong>PAN Number:</strong> ${form.panNumber}`
      : form.panPhoto && withImages
        ? imageTag(await compressImage(form.panPhoto), form.panPhoto.name)
        : form.panPhoto
          ? `<em>Image uploaded (sent separately): ${form.panPhoto.name}</em>`
          : "Not provided";

    return {
      from_name:        form.name,
      address:          form.address,
      dob:              form.dob,
      relation:         form.relation === "son" ? "Son of" : "Daughter of",
      relation_name:    form.relationName,
      marital_status:   form.isMarried ? "Married" : "Unmarried",
      date_of_marriage: form.isMarried ? form.dateOfMarriage : "N/A",
      aadhaar:          aadhaarHtml,
      pan:              panHtml,
      to_email:         "saagarbuildestate@gmail.com",
    };
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setError("");

    try {
      // First attempt: send with compressed inline images
      const params = await buildParams(true);
      try {
        await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, params, EMAILJS_PUBLIC_KEY);
      } catch {
        // Images likely made payload too large — retry without them
        const fallbackParams = await buildParams(false);
        await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, fallbackParams, EMAILJS_PUBLIC_KEY);
      }
      setSubmitted(true);
    } catch {
      setError("Something went wrong. Please try again or call us directly.");
    } finally {
      setSending(false);
    }
  };

  const inputCls = "w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all bg-white";

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="w-[calc(100vw-1rem)] sm:max-w-2xl max-h-[90dvh] overflow-y-auto p-0 gap-0 rounded-2xl border-0">

        {/* Header banner */}
        <div className="bg-gradient-to-r from-amber-700 via-orange-600 to-amber-600 px-4 pt-4 pb-3 sm:px-6 sm:pt-6 sm:pb-4 rounded-t-2xl relative">
          <div
            className="absolute inset-0 opacity-10 rounded-t-2xl"
            style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }}
          />
          <DialogHeader>
            <DialogTitle className="text-white text-lg sm:text-2xl font-bold font-serif text-center tracking-wide">
              Wonder Mega City
            </DialogTitle>
            <p className="text-amber-100 text-center text-xs sm:text-sm mt-1">Registration &amp; Booking Form</p>
          </DialogHeader>
          <div className="mt-3 bg-white/15 backdrop-blur-sm border border-white/30 rounded-xl px-3 py-2.5 sm:px-4 sm:py-3">
            <p className="text-yellow-200 text-xs sm:text-sm font-bold text-center tracking-wide mb-1">
              📢 निवेशकर्ता ध्यान दे
            </p>
            <p className="text-white text-xs sm:text-sm font-semibold text-center leading-relaxed">
              सिर्फ <span className="text-yellow-300 font-bold">₹3,10,000/-</span> के निवेश से पाए{" "}
              <span className="text-yellow-300 font-bold">₹17,000/-</span> मासिक assured rent for 3 years.
            </p>
            <div className="mt-2 pt-2 border-t border-white/20 flex items-center justify-center gap-2">
              <span className="text-amber-200 text-[10px] sm:text-xs uppercase tracking-widest">Booking Amount</span>
              <span className="text-white font-bold text-sm sm:text-base">₹51,000/-</span>
            </div>
          </div>
        </div>

        {submitted ? (
          <div className="p-6 sm:p-10 text-center">
            <div className="w-14 h-14 sm:w-16 sm:h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-7 h-7 sm:w-8 sm:h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-2">Thank You!</h3>
            <p className="text-gray-500 text-sm mb-5">Your booking details have been submitted. Our team will contact you shortly.</p>
            <button
              onClick={() => setOpen(false)}
              className="bg-gradient-to-r from-amber-600 to-orange-600 text-white px-8 py-2.5 rounded-lg font-medium hover:opacity-90 transition-opacity text-sm"
            >
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-4 sm:p-6 space-y-4">

            {/* Name */}
            <div>
              <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-1">
                Full Name <span className="text-red-500">*</span>
              </label>
              <input type="text" name="name" value={form.name} onChange={handleChange}
                required placeholder="Enter your full name" className={inputCls} />
            </div>

            {/* Address */}
            <div>
              <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-1">
                Address <span className="text-red-500">*</span>
              </label>
              <textarea name="address" value={form.address} onChange={handleChange}
                required rows={2} placeholder="Enter your full address"
                className={`${inputCls} resize-none`} />
            </div>

            {/* DOB */}
            <div>
              <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-1">
                Date of Birth <span className="text-red-500">*</span>
              </label>
              <input type="date" name="dob" value={form.dob} onChange={handleChange}
                required className={inputCls} />
            </div>

            {/* Son of / Daughter of */}
            <div>
              <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-1">
                Son of / Daughter of <span className="text-red-500">*</span>
              </label>
              <div className="flex gap-2">
                <select name="relation" value={form.relation} onChange={handleChange}
                  className="border border-gray-200 rounded-lg px-2 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all bg-white flex-shrink-0">
                  <option value="son">Son of</option>
                  <option value="daughter">Daughter of</option>
                </select>
                <input type="text" name="relationName" value={form.relationName}
                  onChange={handleChange} required placeholder="Father's / Guardian's name"
                  className={inputCls} />
              </div>
            </div>

            {/* Date of Marriage */}
            <div>
              <div className="flex items-center gap-3 mb-1">
                <label className="block text-xs sm:text-sm font-semibold text-gray-700">Date of Marriage</label>
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input type="checkbox" name="isMarried" checked={form.isMarried}
                    onChange={handleChange} className="w-4 h-4 accent-amber-600" />
                  <span className="text-xs text-gray-500">I am married</span>
                </label>
              </div>
              {form.isMarried && (
                <input type="date" name="dateOfMarriage" value={form.dateOfMarriage}
                  onChange={handleChange} required={form.isMarried} className={inputCls} />
              )}
            </div>

            {/* Aadhaar Card */}
            <div className="border border-amber-100 rounded-xl p-3 sm:p-4 bg-amber-50/40">
              <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-2">
                Aadhaar Card <span className="text-red-500">*</span>
              </label>
              <div className="flex gap-2 mb-3">
                {(["photo", "number"] as const).map((mode) => (
                  <button key={mode} type="button"
                    onClick={() => setForm((p) => ({ ...p, aadhaarMode: mode }))}
                    className={`flex-1 py-2 text-xs font-medium rounded-lg border transition-all ${
                      form.aadhaarMode === mode
                        ? "bg-amber-600 text-white border-amber-600"
                        : "bg-white text-gray-600 border-gray-200"
                    }`}>
                    {mode === "photo" ? "Upload Photo" : "Enter Number"}
                  </button>
                ))}
              </div>
              {form.aadhaarMode === "photo" ? (
                <>
                  <input ref={aadhaarInputRef} type="file" accept="image/*,.pdf"
                    onChange={handleFileChange("aadhaarPhoto")} className="hidden" />
                  <button type="button" onClick={() => aadhaarInputRef.current?.click()}
                    className="w-full border-2 border-dashed border-amber-300 rounded-lg py-3 text-sm text-amber-700 hover:bg-amber-50 active:bg-amber-100 transition-colors text-center">
                    {form.aadhaarPhoto
                      ? <span className="font-medium text-xs break-all">{form.aadhaarPhoto.name}</span>
                      : <><span className="block text-xl mb-1">📎</span><span className="text-xs">Tap to upload Aadhaar photo / PDF</span></>}
                  </button>
                </>
              ) : (
                <input type="text" name="aadhaarNumber" value={form.aadhaarNumber}
                  onChange={handleChange} required={form.aadhaarMode === "number"}
                  placeholder="XXXX XXXX XXXX" maxLength={14} className={inputCls} />
              )}
            </div>

            {/* PAN Card */}
            <div className="border border-amber-100 rounded-xl p-3 sm:p-4 bg-amber-50/40">
              <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-2">
                PAN Card <span className="text-red-500">*</span>
              </label>
              <div className="flex gap-2 mb-3">
                {(["photo", "number"] as const).map((mode) => (
                  <button key={mode} type="button"
                    onClick={() => setForm((p) => ({ ...p, panMode: mode }))}
                    className={`flex-1 py-2 text-xs font-medium rounded-lg border transition-all ${
                      form.panMode === mode
                        ? "bg-amber-600 text-white border-amber-600"
                        : "bg-white text-gray-600 border-gray-200"
                    }`}>
                    {mode === "photo" ? "Upload Photo" : "Enter Number"}
                  </button>
                ))}
              </div>
              {form.panMode === "photo" ? (
                <>
                  <input ref={panInputRef} type="file" accept="image/*,.pdf"
                    onChange={handleFileChange("panPhoto")} className="hidden" />
                  <button type="button" onClick={() => panInputRef.current?.click()}
                    className="w-full border-2 border-dashed border-amber-300 rounded-lg py-3 text-sm text-amber-700 hover:bg-amber-50 active:bg-amber-100 transition-colors text-center">
                    {form.panPhoto
                      ? <span className="font-medium text-xs break-all">{form.panPhoto.name}</span>
                      : <><span className="block text-xl mb-1">📎</span><span className="text-xs">Tap to upload PAN card photo / PDF</span></>}
                  </button>
                </>
              ) : (
                <input type="text" name="panNumber" value={form.panNumber}
                  onChange={handleChange} required={form.panMode === "number"}
                  placeholder="ABCDE1234F" maxLength={10}
                  className={`${inputCls} uppercase`} />
              )}
            </div>

            {/* Error */}
            {error && (
              <p className="text-xs sm:text-sm text-red-500 bg-red-50 border border-red-200 rounded-lg px-3 py-2 text-center">
                {error}
              </p>
            )}

            {/* Submit */}
            <button type="submit" disabled={sending}
              className="w-full bg-gradient-to-r from-amber-700 via-orange-600 to-amber-600 text-white font-semibold py-3 rounded-xl hover:opacity-90 active:scale-[0.99] transition-all shadow-md shadow-amber-200 text-sm tracking-wide disabled:opacity-60 disabled:cursor-not-allowed">
              {sending ? "Sending…" : "Submit Booking Details"}
            </button>
            <p className="text-center text-xs text-gray-400 -mt-2">
              Your information is safe and will be kept confidential.
            </p>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}

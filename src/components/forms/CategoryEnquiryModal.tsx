"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { inquiryFormSchema } from "@/lib/validations";
import { InquiryFormData, ProductMasterCategory } from "@/types";
import { submitInquiry } from "@/lib/firebase";
import { X, CheckCircle2, Send, Loader2, MessageSquare, AlertCircle } from "lucide-react";

interface CategoryEnquiryModalProps {
  category: ProductMasterCategory | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function CategoryEnquiryModal({
  category,
  isOpen,
  onClose,
}: CategoryEnquiryModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [hpValue, setHpValue] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<InquiryFormData>({
    resolver: zodResolver(inquiryFormSchema),
    defaultValues: {
      inquiryType: "sales",
      message: category
        ? `Enquiry regarding ${category.name} (${category.scope}). Please share product options and availability.`
        : "",
    },
  });

  const onSubmit = async (data: InquiryFormData) => {
    if (isSubmitting) return;

    if (hpValue.trim()) {
      setIsSuccess(true);
      reset();
      setHpValue("");
      return;
    }

    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      await submitInquiry(data);
      setIsSuccess(true);
      reset();
    } catch {
      setErrorMessage(
        "Unable to submit your enquiry right now. Please check your connection and try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setIsSuccess(false);
    setErrorMessage(null);
    setHpValue("");
    onClose();
  };

  if (!isOpen || !category) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="category-enquiry-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-on-background/60 backdrop-blur-sm"
    >
      <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full p-6 md:p-8 relative border border-outline-variant/30 max-h-[90vh] overflow-y-auto">
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close enquiry modal"
          className="absolute top-6 right-6 p-2 rounded-full text-on-surface-variant hover:bg-surface-container transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 text-primary text-xs font-bold uppercase tracking-wider mb-2">
          <MessageSquare className="w-4 h-4" />
          <span>Category Enquiry</span>
        </div>

        <h3
          id="category-enquiry-title"
          className="text-xl font-bold text-on-surface font-manrope pr-8"
        >
          {category.name}
        </h3>
        <p className="text-xs text-on-surface-variant mb-6 mt-1">
          Scope: {category.scope}
        </p>

        {isSuccess ? (
          <div className="py-8 text-center space-y-3">
            <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center mx-auto shadow-md">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <h4 className="text-lg font-bold text-primary font-manrope">
              Enquiry Submitted
            </h4>
            <p className="text-xs text-on-surface-variant max-w-xs mx-auto">
              Thank you for your enquiry about {category.name}. Our team will contact you shortly with suitable options.
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="mt-4 px-6 py-2 bg-primary text-white rounded-full text-xs font-bold cursor-pointer"
            >
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="opacity-0 absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
              <label htmlFor="category_enquiry_hp">Leave this field blank</label>
              <input
                id="category_enquiry_hp"
                type="text"
                value={hpValue}
                onChange={(e) => setHpValue(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
              />
            </div>

            <input type="hidden" value="sales" {...register("inquiryType")} />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-on-surface-variant mb-1 font-manrope">
                  First Name *
                </label>
                <input
                  type="text"
                  placeholder="First name"
                  {...register("firstName")}
                  className={`w-full bg-white border rounded-xl px-3.5 py-2.5 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary ${
                    errors.firstName ? "border-error" : "border-outline-variant/40"
                  }`}
                />
                {errors.firstName && (
                  <p className="text-error text-[11px] mt-1">{errors.firstName.message}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-on-surface-variant mb-1 font-manrope">
                  Last Name *
                </label>
                <input
                  type="text"
                  placeholder="Last name"
                  {...register("lastName")}
                  className={`w-full bg-white border rounded-xl px-3.5 py-2.5 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary ${
                    errors.lastName ? "border-error" : "border-outline-variant/40"
                  }`}
                />
                {errors.lastName && (
                  <p className="text-error text-[11px] mt-1">{errors.lastName.message}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-on-surface-variant mb-1 font-manrope">
                  Email *
                </label>
                <input
                  type="email"
                  placeholder="name@company.com"
                  {...register("email")}
                  className={`w-full bg-white border rounded-xl px-3.5 py-2.5 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary ${
                    errors.email ? "border-error" : "border-outline-variant/40"
                  }`}
                />
                {errors.email && (
                  <p className="text-error text-[11px] mt-1">{errors.email.message}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-on-surface-variant mb-1 font-manrope">
                  Phone
                </label>
                <input
                  type="tel"
                  placeholder="+91 98765 43210"
                  {...register("phone")}
                  className={`w-full bg-white border rounded-xl px-3.5 py-2.5 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary ${
                    errors.phone ? "border-error" : "border-outline-variant/40"
                  }`}
                />
                {errors.phone && (
                  <p className="text-error text-[11px] mt-1">{errors.phone.message}</p>
                )}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-on-surface-variant mb-1 font-manrope">
                Enquiry Details *
              </label>
              <textarea
                rows={3}
                placeholder="Tell us which items or specifications you are looking for..."
                {...register("message")}
                className={`w-full bg-white border rounded-xl px-3.5 py-2.5 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary resize-none ${
                  errors.message ? "border-error" : "border-outline-variant/40"
                }`}
              />
              {errors.message && (
                <p className="text-error text-[11px] mt-1">{errors.message.message}</p>
              )}
            </div>

            {errorMessage && (
              <div className="p-3 rounded-xl bg-error/10 border border-error/30 text-error text-xs flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{errorMessage}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-primary text-white py-3 rounded-full font-manrope font-bold text-sm hover:bg-primary/90 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Sending Enquiry...</span>
                </>
              ) : (
                <>
                  <span>Submit Category Enquiry</span>
                  <Send className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

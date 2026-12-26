
import { useEffect, useState } from "react";

const POPUP_DELAY = 5000;
const SUBMITTED_KEY = "ssprime_enquiry_submitted";
const DISMISSED_KEY = "ssprime_enquiry_popup_dismissed";

export const useEnquiryPopup = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(
    () =>
      localStorage.getItem(SUBMITTED_KEY) === "true" ||
      sessionStorage.getItem(SUBMITTED_KEY) === "true",
  );
  const [isDismissed, setIsDismissed] = useState(
    () => sessionStorage.getItem(DISMISSED_KEY) === "true",
  );

  useEffect(() => {
    if (isSubmitted || isDismissed || isOpen) return;

    const timer = window.setTimeout(() => {
      setIsOpen(true);
    }, POPUP_DELAY);

    return () => window.clearTimeout(timer);
  }, [isDismissed, isOpen, isSubmitted]);

  const openPopup = () => {
    setIsOpen(true);
  };

  const closePopup = () => {
    sessionStorage.setItem(DISMISSED_KEY, "true");
    setIsDismissed(true);
    setIsOpen(false);
  };

  const markAsSubmitted = () => {
    localStorage.setItem(SUBMITTED_KEY, "true");
    setIsSubmitted(true);
    setIsOpen(false);
  };

  return {
    isOpen,
    isSubmitted,
    openPopup,
    closePopup,
    markAsSubmitted,
  };
};

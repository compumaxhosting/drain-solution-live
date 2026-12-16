"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const socialDomains = [
  "facebook.com",
  "instagram.com",
  "linkedin.com",
  "youtube.com",
  "yelp.com",
  "tiktok.com",
  "twitter.com",
  "x.com",
  "whatsapp.com",
  "wa.me",
];

const downloadableExtensions = [
  ".pdf",
  ".doc",
  ".docx",
  ".xls",
  ".xlsx",
  ".ppt",
  ".pptx",
  ".csv",
  ".zip",
];

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

function getSocialDomain(hostname: string) {
  return socialDomains.find(
    (domain) => hostname === domain || hostname.endsWith(`.${domain}`),
  );
}

export function AnalyticsClickTracker() {
  const pathname = usePathname();

  useEffect(() => {
    window.gtag?.("event", "page_view", {
      page_location: window.location.href,
      page_path: pathname,
      page_title: document.title,
    });
  }, [pathname]);

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;

      const sendEvent = (eventName: string, parameters: Record<string, string>) => {
        window.gtag?.("event", eventName, parameters);
      };

      const getLocation = (element: Element) => {
        if (element.closest("footer")) return "footer";
        if (element.closest("header")) return "header";
        if (element.closest(".fixed")) return "fixed_bottom_bar";
        if (element.closest("aside")) return "sidebar";
        if (element.closest("nav")) return "navigation";
        if (element.closest("main")) return "main_content";
        return "page";
      };

      const getElementName = (element: Element, fallback = "Unlabeled element") => {
        return (
          element.getAttribute("data-analytics-name") ||
          element.getAttribute("aria-label") ||
          element.textContent?.trim().replace(/\s+/g, " ") ||
          element.id ||
          fallback
        );
      };

      const button = event.target.closest("button");
      if (button instanceof HTMLButtonElement) {
        const buttonName = getElementName(button, "Button");
        const buttonAction =
          button.getAttribute("data-analytics-action") ||
          (buttonName.toLowerCase().includes("close") ? "close" : "toggle");

        sendEvent("button_click", {
          button_name: buttonName,
          button_action: buttonAction,
          button_id: button.id || "",
          click_location: getLocation(button),
          page_location: window.location.href,
          page_path: window.location.pathname,
          page_title: document.title,
        });
        return;
      }

      const summary = event.target.closest("summary");
      if (summary instanceof HTMLElement) {
        const details = summary.closest("details");
        const faqName = getElementName(summary, "FAQ question");
        sendEvent("faq_click", {
          faq_question: faqName,
          faq_action: details?.open ? "collapse" : "expand",
          click_location: getLocation(summary),
          page_location: window.location.href,
          page_path: window.location.pathname,
          page_title: document.title,
        });
        return;
      }

      const link = event.target.closest("a[href]");
      if (!(link instanceof HTMLAnchorElement)) return;

      const href = link.href;
      const linkText = getElementName(link, "Link");
      const baseParameters = {
        link_url: href,
        link_text: linkText,
        link_domain: link.hostname || "",
        click_location: getLocation(link),
        page_location: window.location.href,
        page_path: window.location.pathname,
        page_title: document.title,
      };

      if (link.protocol === "tel:") {
        sendEvent("phone_call_click", {
          ...baseParameters,
          phone_number: link.href.replace(/^tel:/i, ""),
          button_name: linkText,
        });
        sendEvent("generate_lead", {
          lead_type: "phone_call",
          lead_button: linkText,
          page_location: window.location.href,
          page_path: window.location.pathname,
        });
        return;
      }

      if (link.protocol === "mailto:") {
        sendEvent("email_click", {
          ...baseParameters,
          email_address: link.href.replace(/^mailto:/i, ""),
          button_name: linkText,
        });
        sendEvent("generate_lead", {
          lead_type: "email",
          lead_button: linkText,
          page_location: window.location.href,
          page_path: window.location.pathname,
        });
        return;
      }

      if (link.protocol === "sms:") {
        sendEvent("sms_click", {
          ...baseParameters,
          phone_number: link.href.replace(/^sms:/i, ""),
          button_name: linkText,
        });
        sendEvent("generate_lead", {
          lead_type: "sms",
          lead_button: linkText,
          page_location: window.location.href,
          page_path: window.location.pathname,
        });
        return;
      }

      if (link.protocol === "http:" || link.protocol === "https:") {
        if (link.origin === window.location.origin) {
          if (downloadableExtensions.some((extension) => link.pathname.toLowerCase().endsWith(extension))) {
            sendEvent("file_download_click", {
              ...baseParameters,
              file_url: href,
              file_name: decodeURIComponent(link.pathname.split("/").pop() || "download"),
              file_extension: downloadableExtensions.find(
                (extension) => link.pathname.toLowerCase().endsWith(extension),
              ) || "",
            });
            return;
          }

          sendEvent("internal_link_click", baseParameters);
          sendEvent("navigation_click", {
            destination_url: href,
            destination_text: linkText,
            click_location: getLocation(link),
            page_location: window.location.href,
            page_path: window.location.pathname,
          });
          return;
        }

        const socialDomain = getSocialDomain(link.hostname);
        if (socialDomain) {
          const isWhatsApp = socialDomain === "whatsapp.com" || socialDomain === "wa.me";
          sendEvent("social_media_click", {
            ...baseParameters,
            social_platform: isWhatsApp ? "WhatsApp" : socialDomain,
            button_name: linkText,
          });
          if (isWhatsApp) {
            sendEvent("whatsapp_click", {
              ...baseParameters,
              social_platform: "WhatsApp",
              button_name: linkText,
            });
          }
        }

        sendEvent("external_link_click", {
          ...baseParameters,
          link_domain: link.hostname,
          button_name: linkText,
        });
      }
    };

    document.addEventListener("click", handleClick);

    const handleSubmit = (event: SubmitEvent) => {
      if (!(event.target instanceof HTMLFormElement)) return;

      const submitButton = event.submitter instanceof HTMLButtonElement
        ? event.submitter
        : null;

      window.gtag?.("event", "form_submit", {
        form_name: event.target.getAttribute("data-analytics-form") ||
          event.target.id ||
          "contact_form",
        submit_button: submitButton?.getAttribute("data-analytics-name") ||
          submitButton?.textContent?.trim().replace(/\s+/g, " ") ||
          "Submit",
        page_location: window.location.href,
        page_path: window.location.pathname,
        page_title: document.title,
      });
    };

    document.addEventListener("submit", handleSubmit);
    return () => {
      document.removeEventListener("click", handleClick);
      document.removeEventListener("submit", handleSubmit);
    };
  }, []);

  return null;
}

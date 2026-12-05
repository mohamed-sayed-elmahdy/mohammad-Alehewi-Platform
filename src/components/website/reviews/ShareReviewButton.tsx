"use client";

import { Dialog } from "@base-ui/react/dialog";
import {
  Check,
  Copy,
  Link2,
  Share2,
  X,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useState, type ComponentType, type MouseEvent } from "react";
import {
  FaFacebookF,
  FaWhatsapp,
  FaXTwitter,
} from "react-icons/fa6";
import { FaSnapchatGhost, FaTelegramPlane } from "react-icons/fa";
import Script from "next/script";

type ShareReviewButtonProps = {
  title: string;
  path: string;
};

type ShareIcon = ComponentType<{
  className?: string;
  "aria-hidden"?: boolean;
}>;

type ShareTarget = {
  id: string;
  label: string;
  href?: string;
  icon: ShareIcon;
  iconClassName: string;
  iconContainerClassName?: string;
};

function buildAbsoluteUrl(path: string, locale: string) {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const localizedPath =
    locale === "en" ? `/en${normalizedPath}` : normalizedPath;

  if (typeof window === "undefined") return localizedPath;
  return new URL(localizedPath, window.location.origin).toString();
}

export default function ShareReviewButton({
  title,
  path,
}: ShareReviewButtonProps) {
  const t = useTranslations("Reviews.detail.share");
  const locale = useLocale() === "en" ? "en" : "ar";
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);
  const [snapchatUnavailable, setSnapchatUnavailable] = useState(false);

  const shareUrl = buildAbsoluteUrl(path, locale);
  const encodedUrl = encodeURIComponent(shareUrl);
  const encodedTitle = encodeURIComponent(title);

  const targets: ShareTarget[] = [
    {
      id: "snapchat",
      label: t("snapchat"),
      icon: FaSnapchatGhost,
      iconClassName: "text-black",
    },
    {
      id: "whatsapp",
      label: t("whatsapp"),
      href: `https://wa.me/?text=${encodeURIComponent(`${title} ${shareUrl}`)}`,
      icon: FaWhatsapp,
      iconClassName: "text-[#25D366]",
    },
    {
      id: "x",
      label: t("x"),
      href: `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`,
      icon: FaXTwitter,
      iconClassName: "text-white",
    },
    {
      id: "facebook",
      label: t("facebook"),
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
      icon: FaFacebookF,
      iconClassName: "text-[#1877F2]",
    },
    {
      id: "telegram",
      label: t("telegram"),
      href: `https://t.me/share/url?url=${encodedUrl}&text=${encodedTitle}`,
      icon: FaTelegramPlane,
      iconClassName: "text-white",
      iconContainerClassName: "border-transparent bg-[#229ED9]",
    },
  ];

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen);
    if (!nextOpen) {
      setCopied(false);
      setCopyFailed(false);
    }
  };

  const handleNativeShare = async () => {
    if (typeof navigator === "undefined" || !navigator.share) {
      setOpen(true);
      return;
    }

    try {
      await navigator.share({ title, text: title, url: shareUrl });
    } catch {
      setOpen(true);
    }
  };

  const handleTriggerClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (
      typeof navigator !== "undefined" &&
      typeof navigator.share === "function" &&
      /Mobi|Android|iPhone/i.test(navigator.userAgent)
    ) {
      event.preventDefault();
      void handleNativeShare();
    }
  };

  const handleCopy = async () => {
    let succeeded = false;

    try {
      await navigator.clipboard.writeText(shareUrl);
      succeeded = true;
    } catch {
      const fallback = document.createElement("textarea");
      try {
        fallback.value = shareUrl;
        fallback.setAttribute("readonly", "");
        fallback.style.position = "fixed";
        fallback.style.opacity = "0";
        document.body.appendChild(fallback);
        fallback.select();
        succeeded = document.execCommand("copy");
      } catch {
        succeeded = false;
      } finally {
        fallback.remove();
      }
    }

    setCopied(succeeded);
    setCopyFailed(!succeeded);
  };

  return (
    <Dialog.Root open={open} onOpenChange={handleOpenChange}>
      <Dialog.Trigger
        render={
          <button
            type="button"
            onClick={handleTriggerClick}
            className={`inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-md border border-(--color-accent)/45 bg-(--color-surface)/35 px-4 py-2.5 text-sm font-semibold text-(--color-accent) transition hover:border-(--color-accent)/70 hover:bg-(--color-accent)/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-accent)`}
            aria-haspopup="dialog"
            aria-expanded={open}
          />
        }
      >
        <Share2 className="size-4 shrink-0" aria-hidden="true" />
        <span>{t("button")}</span>
      </Dialog.Trigger>

      <Dialog.Portal keepMounted>
        {open ? (
          <Script
            src="https://sdk.snapkit.com/js/v1/create.js"
            strategy="afterInteractive"
            onReady={() => setSnapchatUnavailable(false)}
            onError={() => setSnapchatUnavailable(true)}
          />
        ) : null}
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm transition-opacity data-[ending-style]:opacity-0 data-[starting-style]:opacity-0" />
        <Dialog.Popup
          dir={locale === "ar" ? "rtl" : "ltr"}
          className="fixed inset-x-4 top-1/2 z-50 mx-auto max-h-[calc(100dvh-2rem)] w-auto max-w-md -translate-y-1/2 overflow-y-auto rounded-[24px] border border-(--color-accent)/30 bg-(--color-background) p-4 shadow-[0_25px_80px_rgba(0,0,0,0.55)] outline-none transition-opacity data-[ending-style]:opacity-0 data-[starting-style]:opacity-0 sm:inset-x-0 sm:p-7"
        >
          <Dialog.Close
            render={
              <button
                type="button"
                aria-label={t("close")}
                className="absolute end-4 top-4 cursor-pointer rounded-full border border-white/10 p-2 text-(--color-secondary-text) transition hover:border-(--color-accent)/40 hover:text-(--color-accent) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-accent)"
              />
            }
          >
            <X className="size-5" aria-hidden="true" />
          </Dialog.Close>

          <div className="pe-10">
            <Dialog.Title className="font-alexandria text-xl font-bold text-(--color-accent)">
              {t("title")}
            </Dialog.Title>
            <Dialog.Description className="mt-2 text-sm leading-7 text-(--color-secondary-text)">
              {t("description")}
            </Dialog.Description>
          </div>

          <div className="mt-4 flex flex-nowrap items-stretch gap-1 sm:mt-6 sm:gap-3">
            {targets.map(
              ({
                id,
                label,
                href,
                icon: Icon,
                iconClassName,
                iconContainerClassName,
              }) =>
                id === "snapchat" ? (
                <div
                  key={id}
                  role="group"
                  aria-label={label}
                  className="flex min-h-11 min-w-0 flex-1 flex-col items-center justify-center gap-1 rounded-xl border border-(--color-accent)/20 bg-(--color-surface)/40 px-0.5 py-1.5 text-center transition hover:border-(--color-accent)/50 hover:bg-(--color-accent)/10 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-(--color-accent) min-[600px]:aspect-square min-[600px]:min-h-0 min-[600px]:gap-1 min-[600px]:rounded-2xl min-[600px]:px-1 min-[600px]:py-1"
                >
                  <div
                    className="relative flex size-9 shrink-0 items-center justify-center min-[600px]:size-9"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none flex size-full items-center justify-center rounded-full bg-[#FFFC00] shadow-sm"
                    >
                      <Icon
                        className={`size-5 min-[600px]:size-7 ${iconClassName}`}
                        aria-hidden={true}
                      />
                    </span>
                    <div
                      className="snapchat-creative-kit-share absolute inset-0 z-10 [&>button]:!absolute [&>button]:!inset-0 [&>button]:!flex [&>button]:!size-full [&>button]:!cursor-pointer [&>button]:!items-center [&>button]:!justify-center [&>button]:!opacity-0"
                      data-theme="dark"
                      data-size="large"
                      data-text="false"
                      data-share-url={shareUrl}
                    />
                  </div>
                  <span className="hidden text-[10px] font-semibold leading-none text-(--color-text) min-[360px]:inline sm:text-xs">
                    {label}
                  </span>
                  {snapchatUnavailable ? (
                    <span className="text-center text-[9px] leading-3 text-red-400 sm:text-[10px] sm:leading-4">
                      {t("snapchatUnavailable")}
                    </span>
                  ) : null}
                </div>
              ) : (
                <a
                  key={id}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex min-h-11 min-w-0 flex-1 flex-col items-center justify-center gap-1 rounded-xl border border-(--color-accent)/20 bg-(--color-surface)/40 px-0.5 py-1.5 text-center transition hover:-translate-y-0.5 hover:border-(--color-accent)/50 hover:bg-(--color-accent)/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-accent) min-[600px]:aspect-square min-[600px]:min-h-0 min-[600px]:gap-1 min-[600px]:rounded-2xl min-[600px]:px-1 min-[600px]:py-1"
                >
                  <span
                    className={`flex size-9 items-center justify-center rounded-full border border-(--color-accent)/25 bg-(--color-accent)/10 min-[600px]:size-9 ${iconContainerClassName ?? ""}`}
                  >
                    <Icon
                      className={`size-5 min-[600px]:size-6 ${iconClassName}`}
                      aria-hidden={true}
                    />
                  </span>
                  <span className="hidden text-[10px] font-semibold leading-none text-(--color-text) min-[360px]:inline sm:text-xs">
                    {label}
                  </span>
                </a>
                ),
            )}
          </div>

          <div className="mt-3 rounded-2xl border border-(--color-accent)/20 bg-(--color-surface)/30 p-2 sm:mt-5 sm:p-3">
            <p className="mb-1.5 text-xs font-semibold text-(--color-secondary-text) sm:mb-2">
              {t("copyLabel")}
            </p>
            <div className="flex items-center gap-2">
              <div className="flex min-w-0 flex-1 items-center gap-2 rounded-xl border border-white/10 bg-black/25 px-2.5 py-2 sm:px-3 sm:py-2.5">
                <Link2
                  className="size-4 shrink-0 text-(--color-accent)"
                  aria-hidden="true"
                />
                <span
                  dir="ltr"
                  className="truncate text-xs text-(--color-secondary-text)"
                >
                  {shareUrl}
                </span>
              </div>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl border border-(--color-accent)/45 bg-(--color-accent)/15 px-2.5 py-2 text-xs font-semibold text-(--color-accent) transition hover:bg-(--color-accent)/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-accent) sm:px-3 sm:py-2.5"
              >
                {copied ? (
                  <>
                    <Check className="size-4" aria-hidden="true" />
                    <span>{t("copied")}</span>
                  </>
                ) : (
                  <>
                    <Copy className="size-4" aria-hidden="true" />
                    <span>{t("copy")}</span>
                  </>
                )}
              </button>
            </div>
            {copyFailed ? (
              <p role="status" aria-live="polite" className="mt-2 text-xs text-red-400">
                {t("copyFailed")}
              </p>
            ) : null}
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

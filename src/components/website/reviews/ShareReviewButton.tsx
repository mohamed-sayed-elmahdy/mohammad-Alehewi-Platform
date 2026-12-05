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
  FaTelegram,
  FaWhatsapp,
  FaXTwitter,
} from "react-icons/fa6";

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
  href: string;
  icon: ShareIcon;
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

  const shareUrl = buildAbsoluteUrl(path, locale);
  const encodedUrl = encodeURIComponent(shareUrl);
  const encodedTitle = encodeURIComponent(title);

  const targets: ShareTarget[] = [
    {
      id: "whatsapp",
      label: t("whatsapp"),
      href: `https://wa.me/?text=${encodeURIComponent(`${title} ${shareUrl}`)}`,
      icon: FaWhatsapp,
    },
    {
      id: "x",
      label: t("x"),
      href: `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`,
      icon: FaXTwitter,
    },
    {
      id: "facebook",
      label: t("facebook"),
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
      icon: FaFacebookF,
    },
    {
      id: "telegram",
      label: t("telegram"),
      href: `https://t.me/share/url?url=${encodedUrl}&text=${encodedTitle}`,
      icon: FaTelegram,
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
            className={`inline-flex min-h-11 items-center gap-2 rounded-md border border-(--color-accent)/45 bg-(--color-surface)/35 px-4 py-2.5 text-sm font-semibold text-(--color-accent) transition hover:border-(--color-accent)/70 hover:bg-(--color-accent)/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-accent)`}
            aria-haspopup="dialog"
            aria-expanded={open}
          />
        }
      >
        <Share2 className="size-4 shrink-0" aria-hidden="true" />
        <span>{t("button")}</span>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm transition-opacity data-[ending-style]:opacity-0 data-[starting-style]:opacity-0" />
        <Dialog.Popup
          dir={locale === "ar" ? "rtl" : "ltr"}
          className="fixed inset-x-4 bottom-4 z-50 mx-auto max-h-[calc(100dvh-2rem)] w-auto max-w-md overflow-y-auto rounded-[24px] border border-(--color-accent)/30 bg-(--color-background) p-5 shadow-[0_25px_80px_rgba(0,0,0,0.55)] outline-none transition-opacity data-[ending-style]:opacity-0 data-[starting-style]:opacity-0 sm:inset-x-0 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 sm:p-7"
        >
          <Dialog.Close
            render={
              <button
                type="button"
                aria-label={t("close")}
                className="absolute end-4 top-4 rounded-full border border-white/10 p-2 text-(--color-secondary-text) transition hover:border-(--color-accent)/40 hover:text-(--color-accent) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-accent)"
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

          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {targets.map(({ id, label, href, icon: Icon }) => (
              <a
                key={id}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-2 rounded-2xl border border-(--color-accent)/20 bg-(--color-surface)/40 px-3 py-4 text-center transition hover:-translate-y-0.5 hover:border-(--color-accent)/50 hover:bg-(--color-accent)/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-accent)"
              >
                <span className="flex size-11 items-center justify-center rounded-full border border-(--color-accent)/25 bg-(--color-accent)/10 text-(--color-accent)">
                  <Icon className="size-5" aria-hidden={true} />
                </span>
                <span className="text-xs font-semibold text-(--color-text)">
                  {label}
                </span>
              </a>
            ))}
          </div>

          <div className="mt-5 rounded-2xl border border-(--color-accent)/20 bg-(--color-surface)/30 p-3">
            <p className="mb-2 text-xs font-semibold text-(--color-secondary-text)">
              {t("copyLabel")}
            </p>
            <div className="flex items-center gap-2">
              <div className="flex min-w-0 flex-1 items-center gap-2 rounded-xl border border-white/10 bg-black/25 px-3 py-2.5">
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
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-(--color-accent)/45 bg-(--color-accent)/15 px-3 py-2.5 text-xs font-semibold text-(--color-accent) transition hover:bg-(--color-accent)/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-accent)"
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

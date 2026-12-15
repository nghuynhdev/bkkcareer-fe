import { Mail, MessageCircle } from "lucide-react";
import { CopyButton } from "@/components/ui/copy-button";
import { company, lineUrl, mailtoApply } from "@/data/site";
import type { Dictionary } from "@/i18n/get-dictionary";

/** Email / LINE / WeChat rows. Used on job pages and the home page. */
export function ContactList({ dict, jobTitle }: { dict: Dictionary; jobTitle?: string }) {
  const rowClass = "flex min-h-14 items-center gap-3 rounded-xl border border-line bg-surface px-4 py-2.5";
  const iconWrap = "flex size-9 shrink-0 items-center justify-center rounded-full";

  return (
    <ul className="grid gap-2">
      <li>
        <a href={mailtoApply(jobTitle)} className={`${rowClass} transition-colors hover:border-ink`}>
          <span className={`${iconWrap} bg-paper-deep text-ink`}>
            <Mail className="size-[18px]" aria-hidden />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-sm text-muted">{dict.contact.email}</span>
            <span className="block truncate text-[15px] font-medium text-ink">{company.email}</span>
          </span>
        </a>
      </li>
      <li>
        <a href={lineUrl()} target="_blank" rel="noopener noreferrer" className={`${rowClass} transition-colors hover:border-ink`}>
          <span className={`${iconWrap} bg-[#06C755] text-white`}>
            <MessageCircle className="size-[18px]" aria-hidden />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-sm text-muted">{dict.contact.line}</span>
            <span className="block text-[15px] font-medium text-ink">{company.lineId}</span>
          </span>
          <span className="shrink-0 text-sm font-semibold text-accent-ink">{dict.contact.openLine}</span>
        </a>
      </li>
      <li className={rowClass}>
        <span className={`${iconWrap} bg-[#07C160] text-white`}>
          <MessageCircle className="size-[18px]" aria-hidden />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-sm text-muted">{dict.contact.wechat}</span>
          <span className="block text-[15px] font-medium text-ink">{company.wechatId}</span>
        </span>
        <CopyButton value={company.wechatId} label="WeChat ID" copyText={dict.ui.copy} copiedText={dict.ui.copied} />
      </li>
    </ul>
  );
}

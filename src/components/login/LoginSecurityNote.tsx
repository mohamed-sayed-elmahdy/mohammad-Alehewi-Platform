import { ShieldCheck } from "lucide-react";

export default function LoginSecurityNote() {
  return (
    <div className="mt-3 flex items-center justify-center gap-2 border-t border-border/70 pt-2 text-xs text-muted-foreground">
      <ShieldCheck className="size-4 text-muted-foreground" aria-hidden="true" />
      <span className="my-1">مخصص للمسؤولين</span>
    </div>
  );
}

import { ArrowLeft, KeyRound, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function LoginForm() {
  return (
    <form className="flex flex-col gap-6">
      <div className="space-y-3.5">
        <label
          htmlFor="username"
          className="block text-sm font-medium text-foreground"
        >
          اسم المستخدم
        </label>
        <div className="relative">
          <UserRound
            className="pointer-events-none absolute right-3.5 top-1/2 size-[18px] -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            id="username"
            name="username"
            type="text"
            autoComplete="username"
            placeholder="أدخل اسم المستخدم"
            className="h-9 rounded-xl border-border/80 bg-background/70 pr-11 pl-4 text-sm shadow-inner shadow-black/10 placeholder:text-muted-foreground/70 focus-visible:border-white/40 focus-visible:ring-white/10"
          />
        </div>
      </div>

      <div className="space-y-3.5">
        <label
          htmlFor="password"
          className="block text-sm font-medium text-foreground"
        >
          كلمة المرور
        </label>
        <div className="relative">
          <KeyRound
            className="pointer-events-none absolute right-3.5 top-1/2 size-[18px] -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            placeholder="أدخل كلمة المرور"
            className="h-9 rounded-xl border-border/80 bg-background/70 pr-11 pl-4 text-sm shadow-inner shadow-black/10 placeholder:text-muted-foreground/70 focus-visible:border-white/40 focus-visible:ring-white/10"
          />
        </div>
      </div>

      <div className="my-1">
        <Button
          type="button"
          className="h-9 w-full cursor-pointer rounded-xl bg-white font-semibold text-black shadow-lg shadow-white/[0.08] transition-all hover:bg-neutral-200"
        >
          تسجيل الدخول
          <ArrowLeft className="size-4" aria-hidden="true" />
        </Button>
      </div>
    </form>
  );
}

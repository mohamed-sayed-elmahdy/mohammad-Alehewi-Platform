import {
  ArrowLeft,
  KeyRound,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import BrandLogo from "@/components/website/BrandLogo";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function LoginPage() {
  return (
    <main className="relative flex min-h-svh items-center justify-center overflow-hidden px-4 py-0">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-40 left-1/2 size-[28rem] -translate-x-1/2 rounded-full bg-white/[0.045] blur-[120px]" />
        <div className="absolute -bottom-48 -right-32 size-96 rounded-full bg-white/[0.025] blur-[110px]" />
        <div className="absolute inset-0 opacity-[0.12] [background-image:radial-gradient(var(--foreground)_0.6px,transparent_0.6px)] [background-size:24px_24px]" />
      </div>

      <section className="relative z-10 w-full max-w-[430px]">
        <div className="mb-4 flex items-center justify-center gap-3">
          <span className="inline-flex size-10 items-center justify-center">
            <BrandLogo
              width={40}
              height={40}
              className="size-10 object-contain"
              priority
            />
          </span>
          <div>
            <p className="font-heading text-sm font-semibold tracking-tight">
              منصة الإعلامي محمد الإحيوي
            </p>
            <p className="mt-0.5 text-xs text-muted-foreground">لوحة التحكم</p>
          </div>
        </div>

        <Card className="gap-3  rounded-3xl border-border/80 bg-card/95 py-6 shadow-2xl shadow-black/60 ring-1 ring-white/[0.06] backdrop-blur-xl">
          <CardHeader className="relative mb-3 px-6 text-center">
            <div className="absolute right-6 top-0 flex size-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.06] text-white shadow-lg shadow-black/20">
              <KeyRound className="size-5" aria-hidden="true" />
            </div>
            <div className="space-y-2 text-center">
              <p className="text-xs font-medium text-foreground">
                مرحبًا بعودتك
              </p>
              <CardTitle className="font-heading text-lg font-bold">
                تسجيل الدخول
              </CardTitle>
              <CardDescription className="w-full text-center leading-6">
                أدخل بياناتك للمتابعة إلى لوحة التحكم
              </CardDescription>
            </div>
          </CardHeader>

          <CardContent className="px-6 pt-1">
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

            <div className="mt-3 flex items-center justify-center gap-2 border-t border-border/70 pt-2 text-xs text-muted-foreground">
              <ShieldCheck className="size-4 text-muted-foreground" aria-hidden="true" />
              <span className="my-1">مخصص للمسؤولين</span>
            </div>
          </CardContent>
        </Card>
      </section>
    </main>
  );
}

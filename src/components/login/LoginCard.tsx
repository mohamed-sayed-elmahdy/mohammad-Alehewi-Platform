import { KeyRound } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import LoginForm from "@/components/login/LoginForm";
import LoginSecurityNote from "@/components/login/LoginSecurityNote";

export default function LoginCard() {
  return (
    <Card className="gap-3  rounded-3xl border-border/80 bg-card/95 py-6 shadow-2xl shadow-black/60 ring-1 ring-white/[0.06] backdrop-blur-xl">
      <CardHeader className="relative mb-3 px-6 text-center">
        <div className="absolute right-6 top-0 flex size-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.06] text-white shadow-lg shadow-black/20">
          <KeyRound className="size-5" aria-hidden="true" />
        </div>
        <div className="space-y-2 text-center">
          <p className="text-xs font-medium text-foreground">مرحبًا بعودتك</p>
          <CardTitle className="font-heading text-lg font-bold">
            تسجيل الدخول
          </CardTitle>
          <CardDescription className="w-full text-center leading-6">
            أدخل بياناتك للمتابعة إلى لوحة التحكم
          </CardDescription>
        </div>
      </CardHeader>

      <CardContent className="px-6 pt-1">
        <LoginForm />
        <LoginSecurityNote />
      </CardContent>
    </Card>
  );
}

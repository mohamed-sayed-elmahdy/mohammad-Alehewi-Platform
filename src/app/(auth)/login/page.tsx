import LoginBackground from "@/components/login/LoginBackground";
import LoginBrand from "@/components/login/LoginBrand";
import LoginCard from "@/components/login/LoginCard";

export default function LoginPage() {
  return (
    <main className="relative flex min-h-svh items-center justify-center overflow-hidden px-4 py-0">
      <LoginBackground />

      <section className="relative z-10 w-full max-w-[430px]">
        <LoginBrand />
        <LoginCard />
      </section>
    </main>
  );
}

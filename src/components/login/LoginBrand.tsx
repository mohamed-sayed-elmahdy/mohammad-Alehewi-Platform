import BrandLogo from "@/components/website/BrandLogo";

export default function LoginBrand() {
  return (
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
  );
}

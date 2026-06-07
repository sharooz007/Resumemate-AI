import Link from "next/link";
import { LucideIcon } from "lucide-react";
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";

interface HomeActionCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  href: string;
  ctaLabel: string;
  variant?: "default" | "outline";
}

export function HomeActionCard({
  icon: Icon,
  title,
  description,
  href,
  ctaLabel,
  variant = "default",
}: HomeActionCardProps) {
  return (
    <Card className="action-card group flex h-full flex-col border-zinc-200 bg-white">
      <CardHeader className="pb-3">
        <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-zinc-100 text-zinc-700 transition-colors group-hover:bg-zinc-900 group-hover:text-white">
          <Icon className="h-5 w-5" />
        </div>
        <CardTitle className="text-xl tracking-tight">{title}</CardTitle>
        <CardDescription className="mt-1 text-[15px] leading-relaxed text-zinc-600">
          {description}
        </CardDescription>
      </CardHeader>
      <CardFooter className="mt-auto pt-1 pb-5">
        <Link 
          href={href} 
          className={buttonVariants({ 
            variant: variant === "outline" ? "outline" : "default", 
            className: "w-full" 
          })}
        >
          {ctaLabel}
        </Link>
      </CardFooter>
    </Card>
  );
}

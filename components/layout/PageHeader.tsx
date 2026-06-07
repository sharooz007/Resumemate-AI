import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface PageHeaderProps {
  title: string;
  description?: string;
  backHref?: string;
  backLabel?: string;
}

export function PageHeader({ 
  title, 
  description, 
  backHref = "/", 
  backLabel = "Back to home" 
}: PageHeaderProps) {
  return (
    <div className="mb-8">
      {backHref && (
        <Link 
          href={backHref} 
          className="inline-flex items-center gap-1.5 text-sm text-zinc-600 hover:text-zinc-900 mb-4"
        >
          <ArrowLeft className="h-4 w-4" />
          {backLabel}
        </Link>
      )}
      <h1 className="text-3xl font-semibold tracking-tight text-zinc-950">{title}</h1>
      {description && (
        <p className="mt-2 max-w-2xl text-lg text-zinc-600">{description}</p>
      )}
    </div>
  );
}

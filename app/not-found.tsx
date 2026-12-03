import Link from "next/link";
import { ArrowLeft, Home } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-4 text-center">
      <span className="text-sm font-bold uppercase tracking-widest text-indigo-500 mb-2">
        404 Error
      </span>
      <h1 className="text-4xl sm:text-6xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">
        Page Not Found
      </h1>
      <p className="text-slate-600 dark:text-slate-400 text-base max-w-md mb-8">
        The project case study or page you are looking for doesn&apos;t exist, has been moved, or is under construction.
      </p>

      <div className="flex items-center gap-4">
        <Button href="/" variant="primary" size="md" leftIcon={<Home className="w-4 h-4" />}>
          Back to Home
        </Button>
        <Button href="/#projects" variant="outline" size="md" leftIcon={<ArrowLeft className="w-4 h-4" />}>
          View Projects
        </Button>
      </div>
    </div>
  );
}

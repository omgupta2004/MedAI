import { Separator } from "@/components/ui/separator";

interface ResultSectionProps {
  icon: React.ReactNode;
  title: string;
  content: string;
  children?: React.ReactNode;
}

export function ResultSection({ icon, title, content, children }: ResultSectionProps) {
  return (
    <div className="space-y-3">
        <div className="flex items-center gap-3">
            <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                {icon}
            </span>
            <h3 className="text-lg font-semibold font-headline">{title}</h3>
        </div>
        <Separator/>
        {content && <div className="prose prose-sm max-w-none text-muted-foreground whitespace-pre-wrap pl-11">
            {content}
        </div>}
        {children}
    </div>
  );
}

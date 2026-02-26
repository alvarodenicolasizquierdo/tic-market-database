import { Check, X, AlertTriangle } from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { NEGATIVE_VALUES, PARTIAL_VALUES, type FeatureValue } from "./compareData";

interface Props {
  value: FeatureValue;
  caveat?: string;
  isCarlos?: boolean;
}

export function CompareValueCell({ value, caveat, isCarlos }: Props) {
  if (value === true) {
    return (
      <CellWrapper caveat={caveat}>
        <Check className={`h-4 w-4 ${isCarlos ? "text-primary" : "text-accent-green"}`} />
      </CellWrapper>
    );
  }

  if (value === false) {
    return (
      <CellWrapper caveat={caveat}>
        <X className="h-4 w-4 text-muted-foreground/40" />
      </CellWrapper>
    );
  }

  if (typeof value === "string") {
    if (NEGATIVE_VALUES.includes(value)) {
      return (
        <CellWrapper caveat={caveat}>
          <span className="text-xs text-muted-foreground/50">{value}</span>
        </CellWrapper>
      );
    }
    if (PARTIAL_VALUES.includes(value)) {
      return (
        <CellWrapper caveat={caveat}>
          <span className="text-xs text-amber-500 flex items-center gap-1">
            <AlertTriangle className="h-3 w-3" />
            {value}
          </span>
        </CellWrapper>
      );
    }
    return (
      <CellWrapper caveat={caveat}>
        <span className={`text-xs font-medium ${isCarlos ? "text-primary" : "text-foreground"}`}>
          {value}
        </span>
      </CellWrapper>
    );
  }

  return null;
}

function CellWrapper({ children, caveat }: { children: React.ReactNode; caveat?: string }) {
  if (!caveat) return <>{children}</>;
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <span className="cursor-help border-b border-dashed border-muted-foreground/30">
          {children}
        </span>
      </TooltipTrigger>
      <TooltipContent className="max-w-xs text-xs">{caveat}</TooltipContent>
    </Tooltip>
  );
}

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { AlertTriangle, Loader2 } from "lucide-react";

/* ---------------- UI HELPERS (NON-BREAKING) ---------------- */
const truncate = (text?: string, length = 10) =>
  text && text.length > length ? text.substring(0, length) + "..." : text;

interface ConfirmDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: string;
  confirmText?: string;
  cancelText?: string;
  variant?: "default" | "destructive";
  onConfirm: () => void;

  /** NEW (UI safety): disable confirm/cancel buttons */
  disabled?: boolean;

  /** NEW (UI safety): show loader on confirm button */
  loading?: boolean;

  /**
   * NEW (optional): if you want dialog to close immediately after clicking confirm
   * default = true (same behavior as your old code)
   */
  closeOnConfirm?: boolean;
}

export function ConfirmDialog({
  open,
  onOpenChange,
  title,
  description,
  confirmText = "Confirm",
  cancelText = "Cancel",
  variant = "default",
  onConfirm,

  disabled = false,
  loading = false,
  closeOnConfirm = true,
}: ConfirmDialogProps) {
  const isDisabled = disabled || loading;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="flex items-start gap-3">
            {variant === "destructive" && (
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-destructive/10">
                <AlertTriangle className="h-5 w-5 text-destructive" />
              </div>
            )}

            <div className="min-w-0">
              {/* Truncated title */}
              <DialogTitle title={title}>
                {truncate(title, 10)}
              </DialogTitle>

              {/* Truncated description */}
              <DialogDescription className="mt-1" title={description}>
                {truncate(description, 10)}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <DialogFooter className="gap-2 sm:gap-0">
          <Button
            variant="outline"
            disabled={isDisabled}
            onClick={() => onOpenChange(false)}
          >
            {cancelText}
          </Button>

          <Button
            disabled={isDisabled}
            variant={variant === "destructive" ? "destructive" : "default"}
            onClick={() => {
              if (isDisabled) return;

              onConfirm();

              // keep your old behavior by default
              if (closeOnConfirm) {
                onOpenChange(false);
              }
            }}
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Please wait...
              </>
            ) : (
              confirmText
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

export default function ForgotPassword({ className = "" }: { className?: string }) {
  const [sent, setSent] = useState(false);

  return (
    <Dialog onOpenChange={() => setSent(false)}>
      <DialogTrigger type="button" className={`underline-offset-2 hover:underline ${className}`}>
        Forgot Password?
      </DialogTrigger>
      <DialogContent className="w-[92vw] max-w-sm rounded-lg bg-[#00418d] text-white">
        <DialogTitle>Reset your password</DialogTitle>
        <DialogDescription className="text-white/80">
          Demo only: password recovery is not connected, so no email will be sent.
        </DialogDescription>
        {sent ? (
          <p role="status">Demo complete. No reset email was sent.</p>
        ) : (
          <form
            className="flex flex-col gap-3"
            onSubmit={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setSent(true);
            }}
          >
            <input type="email" required aria-label="Email" placeholder="Email" className="w-full rounded bg-gray-200 p-3 text-black" />
            <button type="submit" className="rounded bg-[#f73e5d] py-3 font-bold">
              Try demo reset
            </button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}

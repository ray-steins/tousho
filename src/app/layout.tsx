import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Toast as RadixToast, Tooltip } from "radix-ui";

import "@/styles/global.scss";
import "@/styles/tokens/index.scss";

import React from "react";
import Toast, { ToastProvider } from "@/components/ui/toast/Toast";
import AlertDialog, { AlertDialogProvider } from "@/components/ui/alertDialog/AlertDialog";
import Dialog, { DialogProvider } from "@/components/ui/dialog/Dialog";
import { PrefixProvider } from "@/contexts/Prefix";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"]
})

export const metadata: Metadata = {
  title: "Tousho",
  description: "A default starter template by [ STEINS REI ]",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable}`}>
      <body>
        <PrefixProvider>
          <Tooltip.Provider
            delayDuration={400}
          >
            <RadixToast.Provider
              duration={3200}
              swipeDirection='right'
            >
              <AlertDialogProvider>
                <DialogProvider>
                  <ToastProvider>
                    <AlertDialog>
                      <Dialog>
                        <Toast>
                          { children }
                        </Toast>
                      </Dialog>
                    </AlertDialog>
                  </ToastProvider>
                </DialogProvider>
              </AlertDialogProvider>
            </RadixToast.Provider>
          </Tooltip.Provider>
        </PrefixProvider>
      </body>
    </html>
  );
}

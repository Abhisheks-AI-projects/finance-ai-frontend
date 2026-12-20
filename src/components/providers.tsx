"use client";

import { ClerkProvider } from "@clerk/nextjs";
import { Provider } from "react-redux";
import { store } from "@/store/store";
import { AuthSyncProvider } from "@/components/auth-sync";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ClerkProvider
      appearance={{
        elements: {
          footer: "hidden",
          footerAction: "hidden",
          userButtonPopoverFooter: "hidden",
          userButtonPopoverCard:
            "!shadow-sm !border !border-black/5 !rounded-xl !bg-[#fdfbf8]",
          userButtonPopoverActions: "[&>*]:!rounded-lg",
          userButtonPopoverActionButton:
            "!text-foreground hover:!bg-black/5 !transition-colors",
          userButtonPopoverActionButtonIcon: "!text-muted-foreground",
          userPreviewMainIdentifier: "!text-sm !font-semibold !text-foreground",
          userPreviewSecondaryIdentifier: "!text-xs !text-muted-foreground",
        },
      }}
    >
      <Provider store={store}>
        <AuthSyncProvider>{children}</AuthSyncProvider>
      </Provider>
    </ClerkProvider>
  );
}

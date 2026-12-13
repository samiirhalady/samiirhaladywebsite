import React, { createContext, useContext, useState } from "react";
import { TidyCalKey } from "@/lib/content";

export type ConversationTab = "book" | "review" | "whatsapp";

export interface ConversationOptions {
  defaultTab?: ConversationTab;
  tidycalKey?: TidyCalKey;
  contextTitle?: string;
  whatsappPrefill?: string;
}

interface ConversationContextValue {
  isOpen: boolean;
  options: ConversationOptions;
  openConversation: (opts?: ConversationOptions) => void;
  closeConversation: () => void;
}

const ConversationContext = createContext<ConversationContextValue | null>(null);

/** Global provider so any CTA across the site can open the end-to-end conversation modal. */
export function ConversationProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [options, setOptions] = useState<ConversationOptions>({
    defaultTab: "book",
    tidycalKey: "generalInquiry",
  });

  function openConversation(opts?: ConversationOptions) {
    setOptions({
      defaultTab: opts?.defaultTab ?? "book",
      tidycalKey: opts?.tidycalKey ?? "generalInquiry",
      contextTitle: opts?.contextTitle,
      whatsappPrefill: opts?.whatsappPrefill,
    });
    setIsOpen(true);
  }

  function closeConversation() {
    setIsOpen(false);
  }

  return (
    <ConversationContext.Provider
      value={{ isOpen, options, openConversation, closeConversation }}
    >
      {children}
    </ConversationContext.Provider>
  );
}

export function useConversation() {
  const ctx = useContext(ConversationContext);
  if (!ctx) {
    throw new Error("useConversation must be used within ConversationProvider");
  }
  return ctx;
}

"use client";

import { createContext, useContext } from "react";
import { defaultLocale } from "@/i18n/config";
import { getContent, type Content } from "@/i18n/content";

const ContentContext = createContext<Content>(getContent(defaultLocale));

/** Makes the current language's content (loaded on the server) available to every component below. */
export default function LocaleProvider({ content, children }: { content: Content; children: React.ReactNode }) {
  return <ContentContext.Provider value={content}>{children}</ContentContext.Provider>;
}

/** All text and data for the current language: `const { profile, ui } = useContent()`. */
export const useContent = () => useContext(ContentContext);

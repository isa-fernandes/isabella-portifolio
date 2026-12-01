import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { DEFAULT_LOCALE, normalizeLocale } from "./locale.js";
import { messages } from "./messages.js";

const STORAGE_KEY = "portfolio-locale";
const LocaleContext = createContext(null);

function getInitialLocale() {
  if (typeof window === "undefined") return DEFAULT_LOCALE;
  return normalizeLocale(window.localStorage.getItem(STORAGE_KEY));
}

export function LocaleProvider({ children }) {
  const [locale, setActiveLocale] = useState(getInitialLocale);
  const setLocale = useCallback(
    (value) => setActiveLocale(normalizeLocale(value)),
    [],
  );

  useEffect(() => {
    const metadata = messages[locale].metadata;
    const description = document.querySelector('meta[name="description"]');
    if (!description) {
      throw new Error('Missing document meta[name="description"]');
    }

    document.documentElement.lang = locale;
    document.title = metadata.title;
    description.setAttribute("content", metadata.description);
    window.localStorage.setItem(STORAGE_KEY, locale);
  }, [locale]);

  const contextValue = useMemo(
    () => ({ locale, setLocale, messages: messages[locale] }),
    [locale, setLocale],
  );

  return (
    <LocaleContext.Provider value={contextValue}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  const context = useContext(LocaleContext);
  if (!context) {
    throw new Error("useLocale deve ser usado dentro de um LocaleProvider");
  }
  return context;
}

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  type Dispatch,
  type ReactNode,
} from "react";
import { useI18n } from "../../i18n";
import {
  createInitialV2SessionState,
  v2SessionReducer,
  type V2SessionAction,
  type V2SessionState,
} from "./session";

interface V2SessionContextValue {
  state: V2SessionState;
  dispatch: Dispatch<V2SessionAction>;
}

const V2SessionContext = createContext<V2SessionContextValue | null>(null);

/**
 * Session provider for V2. Prefs (locale / reduceMotion) are owned by the shared
 * I18nProvider; mirrored into session state via SYNC_PREFS without remounting.
 * Account / audit / finding / decision / export state is never written to storage.
 */
export function V2SessionProvider({ children }: { children: ReactNode }) {
  const { locale, reduceMotion } = useI18n();
  const [state, dispatch] = useReducer(
    v2SessionReducer,
    { locale, reduceMotion },
    createInitialV2SessionState,
  );

  useEffect(() => {
    dispatch({ type: "SYNC_PREFS", locale, reduceMotion });
  }, [locale, reduceMotion]);

  const value = useMemo(() => ({ state, dispatch }), [state, dispatch]);

  return (
    <V2SessionContext.Provider value={value}>{children}</V2SessionContext.Provider>
  );
}

export function useV2Session(): V2SessionContextValue {
  const ctx = useContext(V2SessionContext);
  if (!ctx) {
    throw new Error("useV2Session must be used within a V2SessionProvider");
  }
  return ctx;
}

import { createContext, useContext } from "react";

export const LenisContext = createContext(null);

/** The active Lenis instance, or null (reduced motion / not yet mounted). */
export const useLenis = () => useContext(LenisContext);

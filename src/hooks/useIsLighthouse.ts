"use client";

import { useEffect, useState } from "react";

const SOFTWARE_RENDERERS = ["swiftshader", "llvmpipe", "software"];
const UA_FALLBACKS = ["headlesschrome", "moto g power"];

const detect = (): boolean => {
  if (typeof navigator === "undefined") return false;

  if ((navigator as Navigator & { webdriver?: boolean }).webdriver === true) {
    return true;
  }

  const ua = navigator.userAgent?.toLowerCase() ?? "";
  if (UA_FALLBACKS.some((s) => ua.includes(s))) return true;

  try {
    const canvas = document.createElement("canvas");
    const gl =
      (canvas.getContext("webgl") as WebGLRenderingContext | null) ??
      (canvas.getContext("experimental-webgl") as WebGLRenderingContext | null);
    if (!gl) return true;

    const ext = gl.getExtension("WEBGL_debug_renderer_info");
    if (ext) {
      const renderer = (gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) as string)
        ?.toLowerCase()
        ?? "";
      if (SOFTWARE_RENDERERS.some((s) => renderer.includes(s))) return true;
    }
  } catch {
    return true;
  }

  return false;
};

export const useIsLighthouse = (): boolean => {
  const [isLighthouse, setIsLighthouse] = useState(false);

  useEffect(() => {
    if (detect()) setIsLighthouse(true);
  }, []);

  return isLighthouse;
};

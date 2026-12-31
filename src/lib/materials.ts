import type { SavedMaterial } from "@/lib/ai-types";

const STORAGE_KEY = "studywise-materials-v1";

export function getMaterials(): SavedMaterial[] {
  if (typeof window === "undefined") return [];
  try {
    const value: unknown = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "[]");
    if (!Array.isArray(value)) return [];
    return value.filter((item): item is SavedMaterial => Boolean(item && typeof item === "object" && typeof item.id === "string" && typeof item.title === "string" && item.result));
  } catch { return []; }
}

export function saveMaterial(material: SavedMaterial): void {
  const materials = getMaterials().filter(item => item.id !== material.id);
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify([material, ...materials].slice(0, 100)));
  window.dispatchEvent(new Event("studywise-materials-changed"));
}

export function deleteMaterial(id: string): void {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(getMaterials().filter(item => item.id !== id)));
  window.dispatchEvent(new Event("studywise-materials-changed"));
}

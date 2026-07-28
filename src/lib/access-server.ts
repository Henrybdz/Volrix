import { cookies } from "next/headers";
import { UNLOCK_COOKIE, parseUnlockCookie } from "./access";

export async function getUnlockedSlugs(): Promise<string[]> {
  const jar = await cookies();
  return parseUnlockCookie(jar.get(UNLOCK_COOKIE)?.value);
}

export async function isModelUnlocked(slug: string): Promise<boolean> {
  const unlocked = await getUnlockedSlugs();
  return unlocked.includes(slug);
}

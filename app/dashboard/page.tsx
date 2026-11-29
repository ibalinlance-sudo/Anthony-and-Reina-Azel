import type { Metadata } from "next";
import Dashboard from "@/components/dashboard/Dashboard";
import { LibraryProvider } from "@/components/dashboard/Library";
import { getLibrary } from "@/lib/library";
import Login from "@/components/dashboard/Login";
import { isAuthed, passwordConfigured } from "@/lib/auth";
import { appsScriptConfigured, scriptPost } from "@/lib/appsScript";
import { getContent } from "@/lib/content";
import "./dashboard.css";
import "./invites.css";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Dashboard", robots: { index: false, follow: false } };

// The Drive folder of uploads: GOOGLE_DRIVE_URL if set, otherwise asked from Apps Script once (then remembered).
let driveCache: string | undefined;
const DRIVE = /^https:\/\/drive\.google\.com\//;
async function driveUrl() {
  const env = process.env.GOOGLE_DRIVE_URL?.trim() ?? "";
  if (DRIVE.test(env)) return env;
  if (driveCache || !appsScriptConfigured()) return driveCache;
  const res = await Promise.race([scriptPost("driveFolder"), new Promise<{ ok: false }>((r) => setTimeout(() => r({ ok: false }), 4000))]).catch(() => ({ ok: false }));
  if (res.ok && "url" in res && typeof res.url === "string" && DRIVE.test(res.url)) driveCache = res.url;
  return driveCache;
}

export default async function DashboardPage() {
  if (!(await isAuthed())) return <Login configured={passwordConfigured()} />;
  const [content, drive] = await Promise.all([getContent({ fresh: true }), driveUrl()]);
  const { invitesSource, ...initial } = content;
  // GOOGLE_SHEET_URL: the spreadsheet's address, for the "Google Sheet" shortcut (only Google Sheets links are accepted)
  const sheet = process.env.GOOGLE_SHEET_URL?.trim() ?? "";
  const sheetUrl = /^https:\/\/docs\.google\.com\/spreadsheets\//.test(sheet) ? sheet : undefined;
  return (
    <LibraryProvider value={getLibrary()}>
      <Dashboard initial={initial} connected={appsScriptConfigured()} invitesSource={invitesSource} sheetUrl={sheetUrl} driveUrl={drive} />
    </LibraryProvider>
  );
}

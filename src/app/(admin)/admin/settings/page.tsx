import { getBlacklist } from "@/actions/blacklist.action";
import { getSettings } from "@/actions/setting.action";
import BlacklistForm from "@/components/setting/blacklist-form";
import SettingForm from "@/components/setting/setting-form";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: 'Cài đặt hệ thống',
  description: 'Cài đặt hệ thống',
}

export const dynamic = "force-dynamic"

export default async function Page() {

  const settingsResult = await getSettings();
  const blacklistResult = await getBlacklist();

  return (
    <div className="space-y-8">
      <SettingForm initialData={settingsResult} />
      <BlacklistForm initialData={blacklistResult} />
    </div>
  )
}

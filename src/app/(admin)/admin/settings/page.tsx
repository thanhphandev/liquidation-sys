import BlacklistForm from "@/components/setting/blacklist-form";
import SettingForm from "@/components/setting/setting-form";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: 'Cài đặt hệ thống',
  description: 'Cài đặt hệ thống',
};


export default async function Page() {

  return (
    <div className="space-y-8">
      <SettingForm />
      <BlacklistForm  />
    </div>
  )
}

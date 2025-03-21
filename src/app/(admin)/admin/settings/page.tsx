import { getSettings } from "@/actions/setting.action";
import SettingForm from "@/components/setting/SettingForm";

export const dynamic = "force-dynamic";

export default async function Page() {

  const result = await getSettings();

  return (
    <SettingForm initialData={result} />
  )
}

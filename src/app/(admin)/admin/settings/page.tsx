import { getSetting } from "@/actions/setting.action";
import SettingForm from "@/components/setting/SettingForm";

export default async function Page() {
  const result = await getSetting();
  if(result.data) {
    return "Error"
  }
  return (
    <SettingForm initialData={result.data} />
  )
}

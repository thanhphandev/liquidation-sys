import { Button } from "@/components/ui/button";
import { env } from "@/env";

export default function Home() {
  return (
    <div className="min-h-screen p-3">
      <h1>Xin chào dự án Thanh lý</h1>
      <Button>Xin chào</Button>
      {env.NODE_ENV === "test" && (
        <p className="text-red-500">This is a development environment</p>)}

    </div>
  );
}

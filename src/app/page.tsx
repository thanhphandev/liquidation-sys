'use client'

import { Button } from "@/components/ui/button";
import { toast } from 'react-hot-toast'

export default function Home() {
  return (
    <div className="min-h-screen p-3">
      <h1>Xin chào dự án Thanh lý</h1>
      <Button onClick={() => toast.success('XIn hao')}>Xin chào</Button>

    </div>
  );
}

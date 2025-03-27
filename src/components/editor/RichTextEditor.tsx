"use client"

import dynamic from "next/dynamic";

const Editor = dynamic(() => import("./Editor"), { ssr: false });

export default function RichTextEditor({ value, onChange }: { value: string | undefined, onChange: (e: string) => void }) {
  return (
    <Editor onChange={onChange} value={value} />
  )
}


"use client"
import { memo, useEffect, useRef, useState } from "react";
import { useQuill } from "react-quilljs";
import { Sparkles } from "lucide-react";

import "quill/dist/quill.snow.css";
import "./override-editor.css";
import { Button } from "../ui/button";
import AiDescriptionModal from "./AiDescriptionModal";
import type { IProductInput } from "@/types";

interface EditorProps {
  value: string | undefined;
  placeholder?: string;
  onChange: (value: string) => void;
  productData?: IProductInput; 
}

const Editor = ({ value, placeholder = "...", onChange, productData }: EditorProps) => {
  const theme = "snow";
  const ref = useRef(true);
  const [isAiModalOpen, setIsAiModalOpen] = useState(false);

  const modules = {
    toolbar: [
      ["bold", "italic", "underline", "strike"],
      [{ align: [] }],

      [{ list: "ordered" }, { list: "bullet" }],
      [{ indent: "-1" }, { indent: "+1" }],

      [{ header: [1, 2, 3, 4, 5, 6, false] }],
      ["link"],
      [{ color: [] }],
    ],
  };

  const formats = [
    "bold",
    "italic",
    "underline",
    "strike",
    "align",
    "list",
    "indent",
    "header",
    "link",
    "color",
  ];

  const { quill, quillRef } = useQuill({
    theme,
    modules,
    formats,
    placeholder,
  });

  useEffect(() => {
    if (quill) {
      if (ref.current) {
        quill.setContents(quill.clipboard.convert({ html: value }), "silent")
        ref.current = false;
      }
      quill.on("text-change", (delta, oldContent, source) => {
        if (source == "user") {
          onChange(quill.root.innerHTML);
        }
      });
    }
  }, [quill, value, onChange]);

  useEffect(() => {
    if (quill && value === "") {
      quill.setText("");
    }
  }, [value, quill]);

  return (
    <div className="relative">
      {productData && (
        <Button 
          type="button" 
          size="sm" 
          variant="outline" 
          className="absolute right-2 top-2 z-10 flex items-center gap-1 bg-white shadow-sm"
          onClick={() => setIsAiModalOpen(true)}
        >
          <Sparkles className="h-4 w-4 text-purple-500" />
          <span>AI Viết Mô Tả</span>
        </Button>
      )}
      <div ref={quillRef} />
      
      {isAiModalOpen && productData && (
        <AiDescriptionModal
          isOpen={isAiModalOpen}
          onClose={() => setIsAiModalOpen(false)}
          productData={productData}
          onGenerateDescription={(description) => {
            if (quill) {
              quill.clipboard.dangerouslyPasteHTML(description);
              onChange(description);
            }
          }}
        />
      )}
    </div>
  );
};

export default memo(Editor);

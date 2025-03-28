"use client"
import { memo, useEffect, useRef } from "react";
import { useQuill } from "react-quilljs";

import "quill/dist/quill.snow.css";
import "./override-editor.css";

interface EditorProps {
  value: string | undefined;
  placeholder?: string;
  onChange: (value: string) => void;
}

const Editor = ({ value, placeholder = "...", onChange }: EditorProps) => {
  const theme = "snow";
  const ref = useRef(true);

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
    <div>
      <div ref={quillRef} />
    </div>
  );
};

export default memo(Editor);

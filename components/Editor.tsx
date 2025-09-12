"use client";

import { useTheme } from "next-themes";
import { useEffect } from "react";
import {
  BlockNoteEditor,
  PartialBlock
} from "@blocknote/core";
import { useCreateBlockNote } from "@blocknote/react";
import { BlockNoteView } from "@blocknote/mantine";

import "@blocknote/core/fonts/inter.css";
import "@blocknote/mantine/style.css";

import { useEdgeStore } from "@/lib/edgestore";

interface EditorProps {
  onChange: (value: string) => void;
  initialContent?: string;
  editable?: boolean;
}

const Editor = ({
  onChange,
  initialContent,
  editable
}: EditorProps) => {
  const { resolvedTheme } = useTheme();
  const { edgestore } = useEdgeStore();

  const handleUpload = async (file: File) => {
    const response = await edgestore.publicFiles.upload({ 
      file
    });

    return response.url;
  };

  const editor: BlockNoteEditor = useCreateBlockNote({
    initialContent: 
      initialContent 
        ? (JSON.parse(initialContent) as PartialBlock[])
        : undefined,
    uploadFile: handleUpload,
  });

  useEffect(() => {
    if (!editor) return;
    const unsubscribe = editor.onChange(() => {
      onChange(JSON.stringify(editor.document, null, 2));
    });
    return unsubscribe;
  }, [editor, onChange]);

  return (
    <div>
      <BlockNoteView
        editor={editor}
        theme={resolvedTheme === "dark" ? "dark" : "light"}
        editable={editable}
      />
    </div>
  );
};

export default Editor;
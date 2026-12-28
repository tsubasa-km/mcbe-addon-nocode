import { Box } from "@mantine/core";
import { Editor } from "@monaco-editor/react";

export default function TextEditor() {
  return (
    <Box>
      <Editor height="90vh" defaultLanguage="javascript" defaultValue="// some comment" />
    </Box>
  );
}
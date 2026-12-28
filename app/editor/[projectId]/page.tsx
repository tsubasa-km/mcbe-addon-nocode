"use client";

import { Rnd } from "react-rnd";
import { Box, Group, Stack, Text } from "@mantine/core";
import MonacoEditor from "@monaco-editor/react";

import Header, { HeaderHeight } from "@/src/header";
import DirectoryTree from "@/src/directoryTree";

export default function Editor({ params }: { params: { projectId: string } }) {
  return (
    <Box>
      <Header />
      <Group>
        <DirectoryTree />
        <MonacoEditor
          height={`calc(100vh - ${HeaderHeight})`}
          defaultLanguage="javascript"
          defaultValue={`// Write your code here...\nfunction hello() {\n  console.log("Hello, World!");\n}`}
        />
      </Group>
    </Box>
  );
}

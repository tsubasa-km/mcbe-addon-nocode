import { Box, Group, Tree, TreeNodeData } from "@mantine/core";
import { IconChevronDown } from "@tabler/icons-react";

const data: TreeNodeData[] = [
  {
    value: 'src',
    label: 'src',
    children: [
      { value: 'src/components', label: 'components', children: [{ value: 'src/components/Button', label: 'Button.tsx' }] },
      { value: 'src/hooks', label: 'hooks' },
    ],
  },
  { value: 'package.json', label: 'package.json' },
];


export default function DirectoryTree() {
  return (
    <Box>
      <Tree
        data={data}
        levelOffset={23}
        renderNode={({ node, expanded, hasChildren, elementProps }) => (
          <Group gap={5} {...elementProps}>
            {hasChildren && (
              <IconChevronDown
                size={18}
                style={{ transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)' }}
              />
            )}
            <span>{node.label}</span>
          </Group>
        )}
      />
    </Box>
  );
}
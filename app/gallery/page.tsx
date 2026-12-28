"use client";
import { Box, Grid, Card, Image, Text, Center } from "@mantine/core";
import { UUID } from "crypto";
import { useRouter } from "next/navigation";

interface Project {
  id: UUID;
  title: string;
  description: string;
  icon: string;
}

const projects: Project[] = [
  {
    id: "4b9dc4e3-4ea7-4091-8775-ae69116f7fe8",
    title: "Project 1",
    description: "Description 1",
    icon: "https://placehold.jp/200x200.png",
  },
  {
    id: "3e36ef0f-3846-41ea-8c9c-ae131eaf78bc",
    title: "Project 2",
    description: "Description 2",
    icon: "https://placehold.jp/200x200.png",
  },
  {
    id: "6aa337ae-7c1f-48d5-a389-9aee8126ef44",
    title: "Project 3",
    description: "Description 3",
    icon: "https://placehold.jp/200x200.png",
  },
];

function ProjectComponent({ project }: { project: Project }) {
  const router = useRouter();
  return (
    <Card key={project.title} shadow="md" radius="md" w={200} h={200} withBorder onClick={() => {
      router.push("/editor/" + project.id);
    }}>
      <Card.Section>
        <Image
          src={project.icon}
          h={100}
          alt={project.title}
          style={{ transition: "height 0.3s ease" }}
        />
      </Card.Section>
      <Card.Section>
        <Text size="lg">{project.title}</Text>
        <Text c="dimmed">{project.description}</Text>
      </Card.Section>
    </Card>
  );
}

export default function Gallery() {
  return (
    <Box>
      <Center h={"100vh"}>
        <Grid>
          {projects.map((project, idx) => (
            <ProjectComponent key={idx} project={project} />
          ))}
        </Grid>
      </Center>
    </Box>
  );
}

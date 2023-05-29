import { QuestPage } from "@/components/Quest/QuestPage/QuestPage";

export default function page({ params: { slug } }: { params: { slug: string } }) {
  return <QuestPage />
}

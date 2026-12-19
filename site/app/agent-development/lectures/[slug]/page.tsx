import { notFound } from 'next/navigation';
import { CourseShell } from '@/components/course-shell';
import { LectureView } from '@/components/lecture-view';
import { agentLessons } from '@/lib/agent-course';
import { agentContent } from '@/lib/agent-content';

type Props = { params: Promise<{slug:string}> };
export function generateStaticParams() {
  return agentLessons.map(({slug}) => ({slug}));
}
export async function generateMetadata({params}: Props) {
  const {slug} = await params;
  return {title:agentLessons.find(l => l.slug === slug)?.title ?? '智能体开发'};
}
export default async function AgentLecturePage({params}: Props) {
  const {slug} = await params;
  const lesson = agentLessons.find(l => l.slug === slug);
  if (!lesson) notFound();
  return <CourseShell active={slug} title={`智能体开发 · 第 ${lesson.number} 讲 · ${lesson.shortTitle}`}>
    <LectureView key={slug} lesson={lesson} content={agentContent(lesson)} />
  </CourseShell>;
}

import { CourseShell } from '@/components/course-shell';
import { ModelCourseOutline } from '@/components/model-course-outline';
import { agentLessons } from '@/lib/agent-course';

export const metadata = { title: '智能体开发' };

export default function AgentDevelopmentPage() {
  return (
    <CourseShell active="agent-development" title="智能体开发">
      <div className="reading-layout">
        <main id="main-content" className="home-content">
          <section className="course-intro">
            <div className="eyebrow">
              <span className="green-rule" />
              AI 工程学 · 智能体开发
            </div>
            <h1>智能体开发</h1>
            <p className="english-title">Agent Development</p>
            <p className="intro-copy">
              从感知与行动出发，学习提示工程、多智能体协作与安全。通过评估和调试，逐步为智能体加入记忆、工具、规划与自主调度能力。
            </p>
          </section>
          <section className="course-section" id="lectures">
            <div className="section-title">
              <h2>课程讲义</h2>
              <span>{agentLessons.length} LECTURES</span>
            </div>
            <ModelCourseOutline agents />
          </section>
        </main>
      </div>
    </CourseShell>
  );
}

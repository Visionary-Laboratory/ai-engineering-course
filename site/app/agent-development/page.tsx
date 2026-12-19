import { CourseShell } from '@/components/course-shell';
import { ModelCourseOutline } from '@/components/model-course-outline';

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
              从单个智能体的感知与行动出发，学习如何设计提示、组织多智能体协作，并控制工具调用的风险。
            </p>
          </section>
          <section className="course-section" id="lectures">
            <div className="section-title">
              <h2>课程讲义</h2>
              <span>3 LECTURES</span>
            </div>
            <ModelCourseOutline agents />
          </section>
        </main>
      </div>
    </CourseShell>
  );
}

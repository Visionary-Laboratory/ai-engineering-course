import { ArrowRight, BookOpen, Cpu, MonitorPlay } from 'lucide-react';
import { CourseShell } from '@/components/course-shell';
import { ModelCourseOutline } from '@/components/model-course-outline';
import { parallelCourse } from '@/lib/course';
import { courseUrl } from '@/lib/course-url';
export default function Home() {
  return (
    <CourseShell>
      <div className="reading-layout">
        <main id="main-content" className="home-content">
          <section className="course-intro">
            <div className="eyebrow">
              <span className="green-rule" />
              上海创智学院 · 2026 秋季
            </div>
            <h1>AI 工程学</h1>
            <p className="english-title">AI Engineering</p>
            <p className="intro-copy">
              理解模型如何计算、如何学习，
              <br />
              建立连接模型、系统与智能体的工程基础。
            </p>
            <div className="intro-actions">
              <a
                className="button primary"
                href={courseUrl(
                  '/model-foundations/lectures/01-neural-networks',
                )}
              >
                <BookOpen size={17} />
                阅读第一讲
                <ArrowRight size={16} />
              </a>
              <a
                className="button secondary"
                href={courseUrl(
                  '/model-foundations/lectures/01-neural-networks?mode=slides',
                )}
              >
                <MonitorPlay size={18} />
                开始授课
              </a>
            </div>
            <div className="course-metadata">
              <span>
                <strong>3</strong> 学分
              </span>
              <i />
              <span>
                <strong>48</strong> 学时
              </span>
              <i />
              <span>
                <strong>16</strong> 周
              </span>
              <i />
              <span>核心基础必修课</span>
            </div>
          </section>
          <section className="course-section" id="lectures">
            <div className="section-title">
              <h2>模型原理</h2>
              <span>MODEL FOUNDATIONS</span>
            </div>
            <ModelCourseOutline />
            <div className="parallel-course-action">
              <a
                className="button secondary"
                href={courseUrl('/model-foundations/')}
              >
                <BookOpen size={17} />
                进入模型原理
                <ArrowRight size={16} />
              </a>
            </div>
          </section>
          <section className="course-section" id="parallel-computing">
            <div className="section-title">
              <h2>并行计算</h2>
              <span>{parallelCourse.english}</span>
            </div>
            <p className="section-description">
              理解并行的思想，掌握 GPU 的语言，从 CUDA 编程基础走向现代 AI
              算子的设计与优化。
            </p>
            <div className="parallel-course-outline">
              {parallelCourse.parts.map((part) => (
                <article className="parallel-course-part" key={part.number}>
                  <div className="parallel-course-heading">
                    <span className="parallel-course-number">
                      PART {part.number}
                    </span>
                    <Cpu size={19} aria-hidden="true" />
                    <h3>{part.title}</h3>
                  </div>
                  <p>{part.summary}</p>
                  <div className="parallel-course-lessons">
                    {part.lectures.map((lecture) => (
                      <a href={courseUrl(lecture.href)} key={lecture.number}>
                        <span>{lecture.number}</span>
                        <strong>{lecture.title}</strong>
                        <ArrowRight size={15} aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </article>
              ))}
            </div>
            <div className="parallel-course-action">
              <a
                className="button secondary"
                href={courseUrl(parallelCourse.href)}
              >
                <BookOpen size={17} />
                进入并行计算与算子编程
                <ArrowRight size={16} />
              </a>
            </div>
          </section>
          <section className="course-section" id="agent-development">
            <div className="section-title">
              <h2>智能体开发</h2>
              <span>AGENT DEVELOPMENT</span>
            </div>
            <ModelCourseOutline agents />
            <div className="parallel-course-action">
              <a
                className="button secondary"
                href={courseUrl('/agent-development/')}
              >
                <BookOpen size={17} />
                进入智能体开发
                <ArrowRight size={16} />
              </a>
            </div>
          </section>
          <section className="course-section" id="assessment">
            <div className="section-title">
              <h2>课程考核</h2>
            </div>
            <div className="assessment-grid ai-assessment">
              <div>
                <span>工程习题</span>
                <strong>
                  30<small>%</small>
                </strong>
                <p>共 3 个题目，依据正确性和性能评分。</p>
              </div>
              <div>
                <span>出席与课堂表现</span>
                <strong>
                  10<small>%</small>
                </strong>
                <p>根据出席率与课堂表现评分。</p>
              </div>
              <div>
                <span>期末考试</span>
                <strong>
                  60<small>%</small>
                </strong>
                <p>考查课程知识与方法的掌握情况。</p>
              </div>
            </div>
          </section>
          <section className="course-section" id="faculty">
            <div className="section-title">
              <h2>授课团队</h2>
            </div>
            <p>
              授课顺序：
              <a href="https://yangxue.site/" target="_blank" rel="noopener noreferrer"><u>杨学</u></a>、
              <a href="https://sherrylone.github.io/" target="_blank" rel="noopener noreferrer"><u>张少锋</u></a>、
              <a href="https://zzh-tech.github.io/" target="_blank" rel="noopener noreferrer"><u>钟志航</u></a>、
              <a href="https://renqiux0302.github.io/xiarenqiu.github.io/" target="_blank" rel="noopener noreferrer"><u>夏纫秋</u></a>、
              <a href="https://renqibing.github.io/" target="_blank" rel="noopener noreferrer"><u>任麒冰</u></a>。
            </p>
            <p>课程负责人：<a href="https://zzh-tech.github.io/" target="_blank" rel="noopener noreferrer"><u>钟志航</u></a>。</p>
          </section>
          <footer className="page-footer">
            <span>AI 工程学</span>
            <span>上海创智学院 · 2026 秋季</span>
          </footer>
        </main>
        <aside className="page-toc">
          <p>本页内容</p>
          <a href="#lectures">模型原理</a>
          <a href="#parallel-computing">并行计算</a>
          <a href="#agent-development">智能体开发</a>
          <a href="#assessment">课程考核</a>
          <a href="#faculty">授课团队</a>
          <div className="toc-divider" />
          <p>课程内容</p>
          <span>
            模型原理
            <br />
            并行计算
            <br />
            系统优化
            <br />
            智能体开发
          </span>
        </aside>
      </div>
    </CourseShell>
  );
}

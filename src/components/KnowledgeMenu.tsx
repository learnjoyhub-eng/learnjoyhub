'use client';

import { useRouter } from 'next/navigation';
import { trackComponentAccess } from '../utils/analytics';
import { KNOWLEDGE_SUBJECTS } from '../utils/knowledgeQuestions';
import { useSettings } from '../hooks/useSettings';
import './KnowledgeMenu.css';

const colors: Record<string, string> = {
  science: 'science-topic',
  gk: 'gk-topic',
  health: 'health-topic',
  'gk-workbook': 'gk-workbook-topic',
  'science/light-and-sound': 'science-topic',
  social: 'gk-topic',
  computer: 'science-topic',
};

// Extra interactive quizzes that only belong to one grade.
const GRADE_EXTRAS = [
  {
    value: 'computer',
    grade: 'grade3',
    label: 'Computer: MS Word and Tux Paint',
    icon: '💻',
    description: 'Shortcut keys, fonts, toolbar and Tux Paint tools. Just tap and drag!',
  },
  {
    value: 'social',
    grade: 'grade3',
    label: 'Social Studies',
    icon: '🗺️',
    description: 'Transport, communication, timelines and Indian history. Just tap and drag!',
  },
  {
    value: 'science/light-and-sound',
    grade: 'grade3',
    label: 'Science: Light and Sound',
    icon: '🔦',
    description: 'Choose the best, fill up, true or false, sort and match. No typing needed!',
  },
  {
    value: 'gk-workbook',
    grade: 'grade3',
    label: 'GK Workbook',
    icon: '🌟',
    description: 'Body, inventors, sports, insects, proverbs, animals & more — match, sort and ABC order!',
  },
];

const KnowledgeMenu = () => {
  const router = useRouter();
  const { settings } = useSettings();
  const activeGrade = settings.grade ?? 'grade2';
  const topics = [...KNOWLEDGE_SUBJECTS, ...GRADE_EXTRAS.filter((t) => t.grade === activeGrade)];

  return (
    <div className="knowledge-menu-container">
      <div className="knowledge-menu-content">
        <button className="back-button-knowledge" onClick={() => router.push('/subjects')}>
          ← Back to Subjects
        </button>

        <div className="knowledge-subject-header">
          <h1>🧠 Knowledge Hub</h1>
          <p>Fun quizzes in Science, General Knowledge, and Health Education</p>
        </div>

        <div className="knowledge-topics">
          {topics.map((topic) => (
            <div
              key={topic.value}
              className={`knowledge-topic-card ${colors[topic.value]}`}
              onClick={() => {
                trackComponentAccess('Knowledge Menu', topic.label);
                router.push(`/knowledge/${topic.value}`);
              }}
            >
              <div className="knowledge-topic-icon">{topic.icon}</div>
              <h2>{topic.label}</h2>
              <p>{topic.description}</p>
              <button className="knowledge-start-button">Start Quiz →</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default KnowledgeMenu;

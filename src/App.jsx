import React, { useState, useEffect, useMemo } from 'react'
import './App.css'

const SEGMENTS = [
  { id: 1, time: '06:00 - 10:00', title: 'Deep Work / Morning Routine' },
  { id: 2, time: '10:00 - 14:00', title: 'Peak Performance / Execution' },
  { id: 3, time: '14:00 - 18:00', title: 'Collaboration / Admin / Review' },
  { id: 4, time: '18:00 - 22:00', title: 'Wind-down / Personal Growth' },
  { id: 5, time: '22:00 - 02:00', title: 'Rest / Night Owl' },
  { id: 6, time: '02:00 - 06:00', title: 'Deep Sleep' },
]

function IndexCardGoal({ goal, onUpdate, onDelete }) {
  const actionItems = goal.actionItems || [];

  const addActionItem = () => {
    const newItem = { id: Date.now(), text: '', completed: false };
    onUpdate({ ...goal, actionItems: [...actionItems, newItem] });
  };

  const updateActionItem = (itemId, updates) => {
    const newItems = actionItems.map(item => item.id === itemId ? { ...item, ...updates } : item);
    onUpdate({ ...goal, actionItems: newItems });
  };

  const deleteActionItem = (itemId) => {
    const newItems = actionItems.filter(item => item.id !== itemId);
    onUpdate({ ...goal, actionItems: newItems });
  };

  return (
    <div className={`index-card ${goal.completed ? 'completed' : ''}`}>
      <input
        className="category-input"
        value={goal.category || ''}
        onChange={(e) => onUpdate({ ...goal, category: e.target.value })}
        placeholder="CATEGORY"
      />
      <textarea
        className="goal-textarea"
        value={goal.text || ''}
        onChange={(e) => onUpdate({ ...goal, text: e.target.value })}
        placeholder="Goal Title..."
        rows="1"
      />

      <div className="card-subsection">
        <label className="subsection-label">Why / Reason</label>
        <textarea
          className="subsection-input"
          value={goal.why || ''}
          onChange={(e) => onUpdate({ ...goal, why: e.target.value })}
          placeholder="Why does this matter?"
          rows="2"
        />
      </div>

      <div className="card-subsection">
        <label className="subsection-label">Obstacles / Challenges</label>
        <textarea
          className="subsection-input"
          value={goal.obstacles || ''}
          onChange={(e) => onUpdate({ ...goal, obstacles: e.target.value })}
          placeholder="What could stop you?"
          rows="2"
        />
      </div>

      <div className="action-items-list">
        {actionItems.map(item => (
          <div key={item.id} className={`action-item ${item.completed ? 'completed' : ''}`}>
            <input
              type="checkbox"
              checked={item.completed}
              onChange={(e) => updateActionItem(item.id, { completed: e.target.checked })}
            />
            <input
              className="action-item-input"
              value={item.text}
              onChange={(e) => updateActionItem(item.id, { text: e.target.value })}
              placeholder="Action item..."
            />
            <button
              style={{ fontSize: '0.6rem', opacity: 0.3 }}
              onClick={() => deleteActionItem(item.id)}
            >
              ×
            </button>
          </div>
        ))}
        <button className="add-action-item" onClick={addActionItem}>
          + ADD ACTION ITEM
        </button>
      </div>

      <div className="card-actions">
        <label className="done-toggle">
          <input
            type="checkbox"
            checked={goal.completed || false}
            onChange={(e) => onUpdate({ ...goal, completed: e.target.checked })}
          />
          {goal.completed ? 'Achieved' : 'Mark Goal Done'}
        </label>
        <button className="delete-card" onClick={onDelete}>×</button>
      </div>
    </div>
  );
}

function SegmentFocusView({ segment, data, updateData }) {
  const goals = data.goals || [];

  const addGoal = () => {
    const newGoal = {
      id: Date.now(),
      category: 'General',
      text: '',
      why: '',
      obstacles: '',
      completed: false,
      actionItems: []
    };
    updateData(segment.id, { ...data, goals: [...goals, newGoal] });
  };

  const updateGoal = (goalId, updatedGoal) => {
    const newGoals = goals.map(g => g.id === goalId ? updatedGoal : g);
    updateData(segment.id, { ...data, goals: newGoals });
  };

  const deleteGoal = (goalId) => {
    const newGoals = goals.filter(g => g.id !== goalId);
    updateData(segment.id, { ...data, goals: newGoals });
  };

  const handleChange = (field, value) => {
    updateData(segment.id, { ...data, [field]: value });
  };

  return (
    <div className="focused-segment">
      <div className="segment-card-large glass">
        <div className="large-title-group">
          <span className="large-time">{segment.time}</span>
          <h2 className="large-title">{segment.title}</h2>
        </div>

        <div className="focus-grid">
          <div className="section-group">
            <label className="section-label">Segment Intention</label>
            <input
              type="text"
              className="text-input"
              style={{ fontSize: '1.2rem', padding: '1rem', color: 'var(--text-primary)' }}
              placeholder="What is the primary vibe for these 4 hours?"
              value={data.intentions || ''}
              onChange={(e) => handleChange('intentions', e.target.value)}
            />
          </div>

          <div className="section-group">
            <label className="section-label">Notes & Thoughts</label>
            <textarea
              rows="4"
              className="text-input"
              placeholder="Deep thoughts, meeting notes, or mid-segment brain dumps..."
              value={data.notes || ''}
              onChange={(e) => handleChange('notes', e.target.value)}
            ></textarea>
          </div>
        </div>

        <div className="goals-container">
          <div className="goals-header">
            <label className="section-label">Goal Index Cards</label>
            <button className="add-goal-btn" onClick={addGoal}>+ Add Index Card</button>
          </div>
          <div className="goal-cards-grid">
            {goals.map(goal => (
              <IndexCardGoal
                key={goal.id}
                goal={goal}
                onUpdate={(updated) => updateGoal(goal.id, updated)}
                onDelete={() => deleteGoal(goal.id)}
              />
            ))}
            {goals.length === 0 && (
              <div style={{ textAlign: 'center', padding: '3rem', opacity: 0.5, border: '1px dashed var(--glass-border)', borderRadius: '1rem', gridColumn: '1 / -1' }}>
                No goals set. Add an index card to begin.
              </div>
            )}
          </div>
        </div>

        <div className="focus-grid" style={{ marginTop: 'auto' }}>
          <div className="productivity-tools" style={{ border: 'none' }}>
            <div className="tool-item">
              <span className="section-label">Segment Energy</span>
              <div className="energy-buttons">
                {[1, 2, 3, 4, 5].map(level => (
                  <button
                    key={level}
                    className={`energy-btn ${data.energy === level ? 'active' : ''}`}
                    onClick={() => handleChange('energy', level)}
                    style={{ width: '40px', height: '40px', fontSize: '1rem' }}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>

            <button
              className={`deep-work-toggle ${data.deepWork ? 'active' : ''}`}
              onClick={() => handleChange('deepWork', !data.deepWork)}
              style={{ padding: '0.8rem 1.5rem', fontSize: '1rem' }}
            >
              {data.deepWork ? 'DEEP WORK MODE ACTIVE' : 'ENTER DEEP WORK'}
            </button>
          </div>

          <div className="review-section section-group" style={{ border: 'none' }}>
            <label className="section-label">Segment Review</label>
            <textarea
              rows="3"
              placeholder="Wins? Lessons? What carries over?"
              className="text-input"
              value={data.review || ''}
              onChange={(e) => handleChange('review', e.target.value)}
            ></textarea>
          </div>
        </div>
      </div>
    </div>
  );
}

function App() {
  const [plannerData, setPlannerData] = useState(() => {
    const saved = localStorage.getItem('4h-planner-data');
    return saved ? JSON.parse(saved) : {};
  });

  const getCurrentSegmentId = () => {
    const hour = new Date().getHours();
    if (hour >= 6 && hour < 10) return 1;
    if (hour >= 10 && hour < 14) return 2;
    if (hour >= 14 && hour < 18) return 3;
    if (hour >= 18 && hour < 22) return 4;
    if (hour >= 22 || hour < 2) return 5;
    return 6;
  };

  const [activeId, setActiveId] = useState(getCurrentSegmentId());

  useEffect(() => {
    localStorage.setItem('4h-planner-data', JSON.stringify(plannerData));
  }, [plannerData]);

  const updateSegmentData = (id, data) => {
    setPlannerData(prev => ({ ...prev, [id]: data }));
  };

  const activeSegment = SEGMENTS.find(s => s.id === activeId);
  const currentNowId = getCurrentSegmentId();

  return (
    <div className="app-container">
      <header>
        <h1 className="title-gradient">4-Hour Flow</h1>
        <div className="timeline-ribbon">
          {SEGMENTS.map(s => (
            <div
              key={s.id}
              className={`timeline-node ${activeId === s.id ? 'active' : ''} ${currentNowId === s.id ? 'current-now' : ''}`}
              onClick={() => setActiveId(s.id)}
            >
              <span style={{ fontWeight: 800 }}>{s.time.split(' ')[0]}</span>
              <span style={{ fontSize: '0.6rem', opacity: 0.8 }}>{s.title.split(' ')[0]}</span>
            </div>
          ))}
        </div>
      </header>

      <main>
        <SegmentFocusView
          segment={activeSegment}
          data={plannerData[activeId] || {}}
          updateData={updateSegmentData}
        />
      </main>

      <footer style={{ marginTop: '2rem', textAlign: 'center' }}>
        <button
          onClick={() => { if (window.confirm('Clear all data?')) setPlannerData({}); }}
          style={{ opacity: 0.4, fontSize: '0.8rem' }}
        >
          Reset All Data
        </button>
      </footer>
    </div>
  )
}

export default App

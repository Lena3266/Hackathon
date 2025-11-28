import React, { useState } from 'react';

const modules = [
  { title: 'Healthy Masculinity', content: 'Respect, consent, empathy' },
  { title: 'Bystander Intervention', content: 'Act safely to prevent abuse' },
];

function LearningModule() {
  const [completed, setCompleted] = useState([]);

  const completeModule = (title) => setCompleted([...completed, title]);

  return (
    <div>
      <h2>Learning Modules</h2>
      {modules.map(mod => (
        <div key={mod.title}>
          <h3>{mod.title}</h3>
          <p>{mod.content}</p>
          <button onClick={() => completeModule(mod.title)}>Complete</button>
        </div>
      ))}
      <p>Completed Modules: {completed.join(', ')}</p>
    </div>
  );
}

export default LearningModule;

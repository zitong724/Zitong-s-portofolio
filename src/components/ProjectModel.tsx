import { ArrowRight } from 'lucide-react';
import type { ProjectModel as ProjectModelData } from '../data/portfolio';

export function ProjectModel({ model }: { model: ProjectModelData }) {
  return (
    <div className="project-model">
      <div className="project-model-intro">
        <p className="project-model-lead">
          {model.subtitle} <strong>{model.title}</strong>
        </p>
      </div>

      <div className="project-model-pillars">
        {model.pillars.map(pillar => (
          <div className="model-pillar" key={pillar.label}>
            <div className="model-pillar-head">
              <span className="model-pillar-label">{pillar.label}</span>
              <span className="model-pillar-role">{pillar.role}</span>
            </div>
            <ul>
              {pillar.items.map(item => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="model-flow">
        <div className="model-flow-head">
          <span className="model-flow-label">{model.flowTitle}</span>
          <span className="model-flow-note">{model.flowNote}</span>
        </div>
        <ol className="model-steps">
          {model.steps.map((step, index) => (
            <li className="model-step" key={step.title}>
              <span className="model-step-index">{String(index + 1).padStart(2, '0')}</span>
              <h4>{step.title}</h4>
              <p>{step.desc}</p>
              {index < model.steps.length - 1 ? (
                <span className="model-step-arrow" aria-hidden="true">
                  <ArrowRight size={13} />
                </span>
              ) : null}
            </li>
          ))}
        </ol>
      </div>

      <p className="model-loop">{model.loop}</p>
    </div>
  );
}

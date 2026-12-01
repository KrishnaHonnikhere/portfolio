import { education, experience, skillGroups } from "@/lib/content/experience"
import { ContentTodo, Evidence, Tags } from "./content"

const monthFormat = new Intl.DateTimeFormat("en", { month: "short", year: "numeric", timeZone: "UTC" })

function Month({ value }: { value: string }) {
  return <time dateTime={value}>{monthFormat.format(new Date(`${value}-01T00:00:00Z`))}</time>
}

export function ExperienceDetails({ showTodos = true }: { showTodos?: boolean }) {
  return (
    <div className="experience-panel">
      <div className="experience-heading">
        <p className="experience-company">{experience.company}</p>
        <p className="muted">{experience.location}</p>
      </div>
      <div className="role-list">
        {experience.positions.map(({ role, start, end, summary }) => (
          <div className="role-row" key={role}>
            <p className="role-date"><Month value={start} /> – {end ? <Month value={end} /> : "Present"}</p>
            <div>
              <h3>{role}</h3>
              <p className="muted">{summary}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="production-work">
        <h3>Production work at Tatvaops</h3>
        <ul>
          {experience.production.map(({ name, contribution, outcome }) => (
            <li key={name}>
              <p><strong>{name}</strong> · {contribution}</p>
              {showTodos ? <Evidence note={outcome} /> : outcome.text && <p>{outcome.text}</p>}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export function SkillsGrid() {
  return (
    <div className="skills-grid">
      {skillGroups.map(({ name, skills }) => (
        <section className="skill-group" key={name}>
          <h3>{name}</h3>
          <Tags items={skills} />
        </section>
      ))}
    </div>
  )
}

export function EducationDetails({ showTodos = true }: { showTodos?: boolean }) {
  return (
    <div className="education-details">
      <p><strong>{education.degree}</strong></p>
      <p>{education.institution}</p>
      <p>{education.graduation.text} · CGPA {education.cgpa}</p>
      {showTodos && education.graduation.todo && (
        <p className="todo-line"><ContentTodo>{education.graduation.todo}</ContentTodo></p>
      )}
    </div>
  )
}

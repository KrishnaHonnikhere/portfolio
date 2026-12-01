import Link from "next/link"
import type { ReactNode } from "react"
import type { ContentNote, WritingEntry } from "@/lib/content/types"

export function PageIntro({
  title,
  description,
  eyebrow,
  children,
}: {
  title: string
  description?: string
  eyebrow?: string
  children?: ReactNode
}) {
  return (
    <header className="page-intro">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h1>{title}</h1>
      {description && <p className="lede">{description}</p>}
      {children}
    </header>
  )
}

export function ContentTodo({ children }: { children: string }) {
  return <span className="content-todo"><strong>TODO</strong> {children}</span>
}

export function Evidence({ note }: { note: ContentNote }) {
  return (
    <>
      {note.text && <p>{note.text}</p>}
      {note.todo && <p className="todo-line"><ContentTodo>{note.todo}</ContentTodo></p>}
    </>
  )
}

export function Tags({ items }: { items: readonly string[] }) {
  return <ul className="tags">{items.map((item) => <li key={item}>{item}</li>)}</ul>
}

export function WritingList({ entries }: { entries: readonly WritingEntry[] }) {
  return (
    <ul className="writing-list">
      {entries.map(({ slug, title, publication, description, link, todo }) => (
        <li className="writing-card" key={slug}>
          <p className="eyebrow">{publication}</p>
          <h3>
            {link ? (
              link.href.startsWith("/") ? <Link href={link.href}>{title}</Link> : <a href={link.href}>{title}</a>
            ) : title}
          </h3>
          <p>{description}</p>
          {todo && !link && <p className="todo-line"><ContentTodo>{todo}</ContentTodo></p>}
        </li>
      ))}
    </ul>
  )
}

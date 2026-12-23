import { Experience } from "~/src/types/experience";
import styles from "./ExperienceCard.module.css";
import Card from "~/src/components/ui/Card/Card";

interface ExperienceCardProps {
  experience: Experience;
}

export default function ExperienceCard({ experience }: ExperienceCardProps) {
  const { id, title, role, duration, short_description, tags } = experience;
  return (
    <Card>
      <div className={styles.layout}>
        <div className={styles.imageWrapper}>
          <h3 className={styles.duration}>{duration}</h3>
        </div>
        <div className={styles.content}>
          <h2 className={styles.title}>
            <a href={`/experiences/${id}`}>
              {role} · {title}
            </a>
          </h2>
          <p className={styles.description}>{short_description}</p>

          {tags && (
            <ul className={styles.tags}>
              {tags.map((tag) => (
                <li key={tag} className={styles.tag}>
                  {tag}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </Card>
  );
}

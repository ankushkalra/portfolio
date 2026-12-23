import { Project } from "~/src/types/project";
import styles from "./SmallProjectCard.module.css";
import Card from "~/src/components/ui/Card/Card";

interface SmallProjectCardProps {
  project: Project;
}

export default function SmallProjectCard({ project }: SmallProjectCardProps) {
  const { id, title, image, short_description, tags } = project;
  return (
    <Card>
      <div className={styles.layout}>
        <div className={styles.imageWrapper}>
          <img
            className={styles.image}
            src={image}
            alt={`${title} project image`}
            loading="lazy"
          />
        </div>
        <div className={styles.content}>
          <h2 className={styles.title}>
            <a href={`/projects/${id}`}>{title}</a>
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

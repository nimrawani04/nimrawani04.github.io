import { GraduationCap, UserRound } from "lucide-react";
import "./../css/MacDockIcon.css";

export type MacDockApp =
  | "about"
  | "all-projects"
  | "experience"
  | "education"
  | "honors"
  | "gallery"
  | "contact"
  | "resume"
  | "calendar"
  | "trash";

interface MacDockIconProps {
  app: MacDockApp;
  date?: Date;
}

const petalColors = ["#f8bd32", "#f78a3d", "#ed5b68", "#d85da4", "#9b70c6", "#658bce", "#6dbb95", "#b8cf55"];

export function MacDockIcon({ app, date = new Date() }: MacDockIconProps) {
  return (
    <span className={`mac-dock-icon mac-dock-icon--${app}`} aria-hidden="true">
      {app === "about" && (
        <span className="mac-address-book">
          <span className="mac-address-binding" />
          <UserRound className="mac-address-person" strokeWidth={1.8} />
          <span className="mac-address-tabs" />
        </span>
      )}
      {app === "all-projects" && (
        <span className="mac-finder-face">
          <span className="mac-finder-half" />
          <span className="mac-finder-eye mac-finder-eye-left" />
          <span className="mac-finder-eye mac-finder-eye-right" />
          <span className="mac-finder-nose" />
          <span className="mac-finder-smile" />
        </span>
      )}
      {app === "experience" && (
        <span className="mac-briefcase">
          <span className="mac-briefcase-handle" />
          <span className="mac-briefcase-body" />
          <span className="mac-briefcase-buckle" />
        </span>
      )}
      {app === "education" && (
        <span className="mac-course-book">
          <span className="mac-course-binding" />
          <GraduationCap className="mac-course-cap" strokeWidth={1.65} />
          <span className="mac-course-pages" />
        </span>
      )}
      {app === "honors" && (
        <span className="mac-award">
          <span className="mac-award-ribbon mac-award-ribbon-left" />
          <span className="mac-award-ribbon mac-award-ribbon-right" />
          <span className="mac-award-medal"><span>★</span></span>
        </span>
      )}
      {app === "gallery" && (
        <span className="mac-photos-flower">
          {petalColors.map((color, index) => (
            <span key={color} className="mac-photos-petal"
              style={{ backgroundColor: color, transform: `rotate(${index * 45}deg)` }} />
          ))}
          <span className="mac-photos-center" />
        </span>
      )}
      {app === "contact" && (
        <span className="mac-mail-envelope">
          <span className="mac-mail-fold" />
          <span className="mac-mail-flap" />
        </span>
      )}
      {app === "resume" && (
        <span className="mac-resume-page">
          <span className="mac-resume-fold" />
          <span className="mac-resume-lines" />
          <span className="mac-resume-signature" />
          <span className="mac-resume-label">PDF</span>
        </span>
      )}
      {app === "calendar" && (
        <>
          <span className="mac-calendar-month">{date.toLocaleDateString("en-US", { month: "short" })}</span>
          <span className="mac-calendar-date">{date.getDate()}</span>
        </>
      )}
      {app === "trash" && (
        <span className="mac-trash-can">
          <span className="mac-trash-lid" />
          <span className="mac-trash-basket" />
        </span>
      )}
    </span>
  );
}

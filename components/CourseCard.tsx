import Link from "next/link";
import Stars from "./Stars";

export type Course = {
  title: string;
  blurb: string;
  rating: number;
  reviews: number;
  learners: string;
  level: string;
  badge?: string;
  gradient: string;
};

export default function CourseCard({ course }: { course: Course }) {
  return (
    <Link
      href="/services"
      className="group flex flex-col bg-white text-left shadow-card transition hover:shadow-cardHover"
    >
      <div
        className={`relative aspect-[4/3] w-full overflow-hidden ${course.gradient}`}
      >
        <div className="absolute inset-0 flex items-end p-5">
          <p className="text-lg font-extrabold leading-tight text-white drop-shadow">
            {course.title}
          </p>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="line-clamp-2 text-sm font-bold text-brand-ink group-hover:text-brand">
          {course.title}
        </h3>
        <p className="mt-1 line-clamp-2 text-xs text-brand-muted">
          {course.blurb}
        </p>
        <p className="mt-1 text-xs text-brand-muted">[Your Name]</p>
        <div className="mt-1 flex items-center gap-1.5">
          <span className="text-sm font-bold text-brand-star">
            {course.rating.toFixed(1)}
          </span>
          <Stars rating={course.rating} />
          <span className="text-xs text-brand-muted">
            ({course.reviews.toLocaleString()})
          </span>
        </div>
        <p className="mt-1 text-xs text-brand-muted">
          {course.learners} learners · {course.level}
        </p>
        <div className="mt-3 flex items-center gap-2">
          {course.badge && (
            <span className="bg-[#eceb98] px-2 py-0.5 text-[11px] font-bold text-brand-ink">
              {course.badge}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}

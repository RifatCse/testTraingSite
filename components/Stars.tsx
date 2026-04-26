export default function Stars({
  rating,
  size = "sm",
}: {
  rating: number;
  size?: "sm" | "md";
}) {
  const dim = size === "md" ? "h-4 w-4" : "h-3.5 w-3.5";
  const full = Math.floor(rating);
  const half = rating - full >= 0.5;
  return (
    <span className="inline-flex items-center gap-0.5 text-brand-star">
      {[0, 1, 2, 3, 4].map((i) => {
        const filled = i < full;
        const isHalf = !filled && i === full && half;
        return (
          <svg
            key={i}
            viewBox="0 0 24 24"
            className={dim}
            aria-hidden
          >
            <defs>
              <linearGradient id={`half-${i}`}>
                <stop offset="50%" stopColor="currentColor" />
                <stop offset="50%" stopColor="#f3ca8c" />
              </linearGradient>
            </defs>
            <path
              fill={
                filled
                  ? "currentColor"
                  : isHalf
                    ? `url(#half-${i})`
                    : "#f3ca8c"
              }
              d="M12 2l2.9 6.6 7.1.7-5.4 4.9 1.6 7L12 17.8 5.8 21.2l1.6-7L2 9.3l7.1-.7z"
            />
          </svg>
        );
      })}
    </span>
  );
}

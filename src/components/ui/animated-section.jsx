export function AnimatedSection({ children, className = "", ...props }) {
  return (
    <section className={className} {...props}>
      {children}
    </section>
  );
}

// Deprecated — section titles are now inlined per section in the redesign.
export default function SectionTitle({ title }: { title: string }) {
  return (
    <h2 className="font-display text-olive text-center text-3xl tracking-[0.22em]">
      {title.toUpperCase()}
    </h2>
  );
}

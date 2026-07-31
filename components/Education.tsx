import { education } from "@/lib/data";

export default function Education() {
  return (
    <section id="education" className="section pt-20 md:pt-24 pb-20 md:pb-28">
      <h2 className="font-extrabold text-3xl md:text-5xl tracking-tight mb-10">Education</h2>

      {education.map((item, i) => (
        <div
          key={item.degree}
          className={`flex flex-wrap justify-between gap-1.5 py-5 border-t ${
            i === education.length - 1 ? "border-b" : ""
          } border-line`}
        >
          <div>
            <div className="font-bold text-base">{item.degree}</div>
            <div className="text-[13px] text-faint mt-1">{item.school}</div>
            {"note" in item && item.note && (
              <div className="text-[13px] text-teal mt-1">{item.note}</div>
            )}
          </div>
          <div className="font-mono text-xs text-teal">{item.years}</div>
        </div>
      ))}
    </section>
  );
}

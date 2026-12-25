const REASONS = [
  { title: "Freshly prepared",
    body: "Cooked every morning in our Karapakkam kitchen, Monday to Saturday, never stored overnight." },
  { title: "Real ingredients",
    body: "Crisp vegetables, quality protein, soaked oats and house-made dressings with nothing artificial." },
  { title: "Transparent nutrition",
    body: "Calories and protein are printed on every bowl, breakfast and wrap, so you know what is on your plate." },
  { title: "Convenient delivery",
    body: "Free within 5 km of Karapakkam, and ₹10 per extra kilometre. Breakfast and lunch by 9 AM; dinner by 6 PM." },
];

export default function WhySalsa() {
  return (
    <section className="border-b border-warmgrey">
      <div className="shell py-12 lg:py-16">
        <h2 data-reveal className="t-headline text-charcoal">Why Salsa Salad?</h2>
        <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {REASONS.map((r, i) => (
            <div key={r.title} data-reveal data-reveal-delay={i * 60} className="border-t border-olive pt-4">
              <h3 className="t-title text-olive">{r.title}</h3>
              <p className="t-body mt-2 text-subtle">{r.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

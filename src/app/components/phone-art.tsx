export function PhoneArt({ tone = "stone" }: { tone?: string }) {
  return (
    <div className={`phone-art tone-${tone}`} aria-hidden="true">
      <div className="phone-front"><i className="phone-island" /><i className="phone-wallpaper" /></div>
    </div>
  );
}

/* Tweaks for the Neeta Wala site — accent palette, display font, motion */
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": ["#DD7A1C", "#BC6310", "#FBE8D2"],
  "displayFont": "Cormorant Garamond",
  "motion": true
}/*EDITMODE-END*/;

const ACCENT_OPTIONS = [
  ["#DD7A1C", "#BC6310", "#FBE8D2"],   // Saffron (default)
  ["#8A2B3A", "#6E1D2A", "#F4E0E2"],   // Deep maroon
  ["#2E7D58", "#1E6B4E", "#E2EFE7"]    // Heritage green
];

function NWTweaks() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  React.useEffect(() => {
    const root = document.documentElement;
    const [a, deep, soft] = t.accent;
    root.style.setProperty("--saffron", a);
    root.style.setProperty("--saffron-deep", deep);
    root.style.setProperty("--saffron-soft", soft);
    root.style.setProperty("--font-display", `"${t.displayFont}", Georgia, serif`);
    if (t.motion) root.removeAttribute("data-motion");
    else root.setAttribute("data-motion", "off");
  }, [t]);

  return (
    <TweaksPanel>
      <TweakSection label="Brand" />
      <TweakColor label="Accent" value={t.accent} options={ACCENT_OPTIONS}
                  onChange={(v) => setTweak("accent", v)} />
      <TweakSelect label="Display font" value={t.displayFont}
                   options={["Cormorant Garamond", "Marcellus", "Playfair Display"]}
                   onChange={(v) => setTweak("displayFont", v)} />
      <TweakSection label="Motion" />
      <TweakToggle label="Animations" value={t.motion}
                   onChange={(v) => setTweak("motion", v)} />
    </TweaksPanel>
  );
}

const _nwTweaksMount = document.createElement("div");
document.body.appendChild(_nwTweaksMount);
ReactDOM.createRoot(_nwTweaksMount).render(<NWTweaks />);

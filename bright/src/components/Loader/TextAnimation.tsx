import "./TextAnimation.css";

const TextAnimation = ({ text = "Loading" }: { text?: string }) => (
  <p className="text-animation text-sm font-medium tracking-wide text-primary-color">
    {text}
    <span>.</span>
    <span>.</span>
    <span>.</span>
  </p>
);

export default TextAnimation;

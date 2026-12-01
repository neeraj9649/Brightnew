import TextAnimation from "./TextAnimation";

const Loader = () => (
  <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center gap-4 bg-white/80 backdrop-blur-sm">
    <div className="h-12 w-12 animate-spin rounded-full border-4 border-gray-200 border-t-primary-color" />
    <TextAnimation text="Loading" />
  </div>
);

export default Loader;

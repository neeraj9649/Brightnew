export default function TourListStatus({ status, retry, empty }: {
  status: "loading" | "error" | "ready";
  retry: () => void;
  empty: string;
}) {
  return (
    <div className="mt-6 rounded-xl border border-[#eadfce] bg-white/80 p-5 text-sm text-ink" role="status">
      {status === "loading" ? "Loading tours…" : status === "ready" ? empty : (
        <>
          Tours couldn’t be loaded.
          <button type="button" className="ml-2 cursor-pointer font-semibold underline" onClick={retry}>Try again</button>
        </>
      )}
    </div>
  );
}

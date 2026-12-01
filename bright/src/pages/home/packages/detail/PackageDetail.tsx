import { lazy, Suspense } from "react";
import { Helmet } from "react-helmet-async";
import { useParams } from "react-router-dom";
import { useTour } from "../../../../services/tours";
import TourListStatus from "../../destination/TourListStatus";
import "./packageDetail.css";

const PackageDetailContent = lazy(() => import("./PackageDetailContent"));
const NotFound = lazy(() => import("../../../not-found/NotFound"));

const DetailLoading = () => (
  <div className="pd" role="status" aria-busy="true">
    <span className="sr-only">Loading tour details…</span>
    <div aria-hidden="true">
      <div className="pd-hero">
        <div className="pd-wrap pd-hero-grid">
          <div className="pd-placeholder-copy">
            <div />
            <div />
            <div />
          </div>
          <div className="pd-gallery pd-placeholder-gallery" />
        </div>
      </div>
      <div className="pd-tabs"><div className="pd-wrap pd-placeholder-tabs" /></div>
      <div className="pd-wrap pd-body">
        <div className="pd-panel pd-placeholder-panel" />
        <div className="pd-panel pd-placeholder-panel" />
      </div>
    </div>
  </div>
);

export default function PackageDetail() {
  const { id = "" } = useParams();
  // Start fetching the catalogue entry while the detail UI chunk is loading.
  const request = useTour(id);

  return (
    <>
      <Helmet><link rel="preconnect" href="https://resources.brightwingstravel.com" /></Helmet>
      <Suspense fallback={<DetailLoading />}>
        {request.result.status === "error" ? (
          <div className="pd"><div className="pd-wrap py-12"><TourListStatus status="error" retry={request.retry} empty="" /></div></div>
        ) : request.result.status === "ready" && !request.result.data ? (
          <div className="pd"><NotFound /></div>
        ) : (
          <PackageDetailContent key={id} detail={request.result.status === "ready" ? request.result.data : null} loadingFallback={<DetailLoading />} />
        )}
      </Suspense>
    </>
  );
}

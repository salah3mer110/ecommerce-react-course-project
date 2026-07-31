import { Link } from "react-router-dom";
import Button from "../../components/common/Button";

function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-md bg-background px-sm text-center">
      <span className="text-label-sm uppercase tracking-widest text-primary">
        404
      </span>
      <h1 className="text-display-lg-mobile text-on-background">
        This page wandered off.
      </h1>
      <p className="text-body-lg text-on-surface-variant w-full">
        The page you&apos;re looking for doesn&apos;t exist or has moved.
      </p>
      <Link to="/">
        <Button variant="primary">Back to shop</Button>
      </Link>
    </div>
  );
}

export default NotFound;

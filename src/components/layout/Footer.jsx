import { FiSend, FiShare2, FiGlobe, FiThumbsUp } from "react-icons/fi";

const columns = [
  {
    heading: "Company",
    links: ["About Us", "Careers", "Privacy Policy"],
  },
  {
    heading: "Support",
    links: ["Contact", "Shipping Info", "Returns"],
  },
];

function Footer() {
  return (
    <footer className="w-full border-t border-outline-variant bg-surface-container-high py-xl">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-lg px-gutter md:flex-row">
        <div className="flex  flex-col gap-sm">
          <span className="text-headline-md font-bold text-primary">
            ShopEase
          </span>
          <p className="text-body-md text-on-surface-variant">
            Redefining the online shopping experience through quality curation
            and intuitive design.
          </p>
          <div className="mt-sm flex gap-md">
            <a
              href="#"
              aria-label="Share"
              className="text-on-surface-variant transition-colors hover:text-primary"
            >
              <FiShare2 />
            </a>
            <a
              href="#"
              aria-label="Website"
              className="text-on-surface-variant transition-colors hover:text-primary"
            >
              <FiGlobe />
            </a>
            <a
              href="#"
              aria-label="Follow"
              className="text-on-surface-variant transition-colors hover:text-primary"
            >
              <FiThumbsUp />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-xl md:grid-cols-3">
          {columns.map((column) => (
            <div key={column.heading} className="flex flex-col gap-sm">
              <span className="mb-1 text-label-sm font-bold uppercase tracking-wider text-on-surface">
                {column.heading}
              </span>
              {column.links.map((link) => (
                <a
                  key={link}
                  href="#"
                  className="text-label-sm text-on-surface-variant transition-colors hover:text-primary"
                >
                  {link}
                </a>
              ))}
            </div>
          ))}

          <div className="flex flex-col gap-sm">
            <span className="mb-1 text-label-sm font-bold uppercase tracking-wider text-on-surface">
              Newsletter
            </span>
            <p className="text-label-sm text-on-surface-variant">
              Subscribe for updates and deals.
            </p>
            <form className="flex" onSubmit={(event) => event.preventDefault()}>
              <input
                type="email"
                placeholder="Email"
                className="w-full rounded-l-lg border-none bg-surface-container-low p-2 text-label-sm outline-none focus:ring-1 focus:ring-primary"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="rounded-r-lg bg-primary p-2 text-on-primary transition-colors hover:bg-primary-container"
              >
                <FiSend />
              </button>
            </form>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-xl max-w-7xl border-t border-outline-variant/30 px-gutter pt-md text-center">
        <span className="text-label-sm text-on-surface-variant">
          © 2026 ShopEase Inc. All rights reserved.
        </span>
      </div>
    </footer>
  );
}

export default Footer;

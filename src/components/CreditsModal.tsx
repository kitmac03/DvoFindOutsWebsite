
export default function CreditsModal() {
  return (
    <div className="w-full text-center py-4 px-4 border-t border-border dark:border-d-border">
      <div className="flex flex-col items-center gap-2">

        <span className="text-xl">📸</span>

        <h3 className="text-sm font-semibold text-ink dark:text-d-text">
          Photo Credits
        </h3>

        <p className="text-xs text-ink-light dark:text-d-muted max-w-xl">
          Credits to the respective owners of the photos used
          on this website. All images belong to their rightful owners.
        </p>

        <p className="text-[11px] text-muted dark:text-d-muted mt-1">
          © {new Date().getFullYear()} All Rights Reserved.
        </p>

      </div>
    </div>
  );
}

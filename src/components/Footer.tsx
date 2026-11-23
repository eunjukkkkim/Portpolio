import { profile } from "@/data/resume";

export function Footer() {
  return (
    <footer className="no-print border-t border-hairline">
      <div className="mx-auto flex max-w-[1120px] flex-col gap-2 px-4 py-10 text-body-sm sm:flex-row sm:justify-between sm:px-6">
        <p>{profile.name}</p>
        <p className="flex flex-wrap gap-x-5 gap-y-1">
          <a href={`mailto:${profile.email}`} className="hover:text-ink hover:underline">
            {profile.email}
          </a>
          <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className="hover:text-ink hover:underline">
            {profile.phone}
          </a>
        </p>
      </div>
    </footer>
  );
}

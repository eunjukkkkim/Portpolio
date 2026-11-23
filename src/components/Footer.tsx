import { profile } from "@/data/resume";
import { Container } from "./ui";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-hairline">
      <Container className="flex flex-col gap-6 py-12 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[40px] font-[340] leading-none tracking-tight">{profile.name}</p>
          <p className="mt-3 text-caption">
            {profile.nameEn}, {profile.role}
          </p>
        </div>
        <ul className="flex flex-col gap-2 text-body-sm sm:items-end">
          <li>
            <a href={`mailto:${profile.email}`} className="underline-offset-4 hover:underline">
              {profile.email}
            </a>
          </li>
          <li>
            <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className="underline-offset-4 hover:underline">
              {profile.phone}
            </a>
          </li>
          <li className="text-caption">© {new Date().getFullYear()} {profile.nameEn}</li>
        </ul>
      </Container>
    </footer>
  );
}

import { CONTACT_EMAIL, PRESS_EMAIL } from "@/config/siteConfig";

type ContactSlotProps = {
  compact?: boolean;
};

export function ContactSlot({ compact = false }: ContactSlotProps) {
  const email = PRESS_EMAIL ?? CONTACT_EMAIL;

  if (email) {
    return (
      <div>
        {!compact ? <h3>Press & Inquiries</h3> : null}
        <p>
          <a href={`mailto:${email}`}>{email}</a>
        </p>
      </div>
    );
  }

  return (
    <div className={compact ? undefined : "placeholder-box"}>
      {!compact ? <h3>Press & Inquiries</h3> : <strong>Press & Inquiries</strong>}
      <p>
        Coming soon. A public studio address will be published here.
      </p>
    </div>
  );
}

import { SiteLink } from "./SiteLink";

export function Contact() {
  return (
    <footer className="col pt-7 pb-12">
      <p>
        I’m open to full-time work, research collaborations and consulting.{" "}
        <a href="mailto:joshimayank08012007@gmail.com">Email me</a>, or find me on{" "}
        <SiteLink href="https://github.com/lothnic">GitHub</SiteLink> and{" "}
        <SiteLink href="https://linkedin.com/in/mayank-joshi-7a5494291">LinkedIn</SiteLink>.
      </p>
    </footer>
  );
}

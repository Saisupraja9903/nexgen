import { Photo } from "@/components/common/photo";
import { SectionHeading } from "@/components/common/section-heading";
import { sampleTeamMembers, teamMembers } from "@/content/team";
import { TeamMemberCard } from "./team-member-card";
import styles from "./team-section.module.css";

export function TeamSection() {
  const showingSamples = teamMembers.length === 0;
  const members = showingSamples ? sampleTeamMembers : teamMembers;

  return (
    <section aria-label="Meet Our Team" className={`${styles.background} py-16 text-white md:py-24`}>
      <div className={`${styles.layout} mx-auto max-w-[1440px] gap-7 px-5 md:px-10 lg:gap-10`}>
        <div>
          <SectionHeading
            eyebrow="Our Team"
            title="Meet Our Team"
            tone="dark"
            description="Meet the people behind NexGen Sports Infra, bringing expertise, innovation, and dedication to every sports infrastructure project."
          />
          {showingSamples && <p className="mt-4 text-sm text-white/75">Sample profiles with placeholder images.</p>}
        </div>
        <ul aria-label="Team member cards" className={`${styles.cards} gap-4 px-2 pb-5 pt-2 sm:gap-6`}>
          {members.map((member) => (
            <li key={member.slug} className={`${styles.item} scroll-ml-2`}>
              <TeamMemberCard member={member}>
                <Photo src={member.portrait} alt={showingSamples ? "" : `Portrait of ${member.name}`} position={member.portraitPosition} sizes="(min-width: 640px) 240px, 208px" />
              </TeamMemberCard>
              {member.linkedin && (
                <a href={member.linkedin} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-sm font-semibold text-white underline-offset-4 hover:underline">
                  LinkedIn
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

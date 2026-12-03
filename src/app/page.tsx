import LinkList from "@/components/LinkList";
import ProfileHeader from "@/components/ProfileHeader";
import { links, profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col px-5 pb-16 pt-16 sm:pt-24">
      <ProfileHeader profile={profile} />
      <LinkList links={links} />
    </main>
  );
}

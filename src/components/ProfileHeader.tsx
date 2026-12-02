import Image from "next/image";
import type { Profile } from "@/data/profile";

export default function ProfileHeader({ profile }: { profile: Profile }) {
  return (
    <header className="flex flex-col items-center text-center">
      <Image
        src={profile.imageUrl}
        alt={`${profile.name} 프로필 사진`}
        width={112}
        height={112}
        priority
        unoptimized
        className="h-28 w-28 rounded-full object-cover ring-2 ring-neutral-200 dark:ring-neutral-700"
      />
      <h1 className="mt-5 text-xl font-bold">{profile.name}</h1>
      <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
        {profile.bio}
      </p>
    </header>
  );
}

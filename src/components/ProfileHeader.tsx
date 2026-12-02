import Image from "next/image";
import type { Profile } from "@/data/profile";

export default function ProfileHeader({ profile }: { profile: Profile }) {
  return (
    <header className="flex flex-col items-center text-center">
      {/* 밝은 테두리 + 따뜻한 그림자로 살짝 떠 있는 느낌 */}
      <div className="rounded-full bg-gradient-to-b from-white to-orange-100 p-1 shadow-[0_12px_32px_-12px_rgba(168,92,48,0.45),0_2px_6px_-2px_rgba(168,92,48,0.2)] dark:from-white/20 dark:to-white/5 dark:shadow-[0_12px_32px_-12px_rgba(0,0,0,0.7)]">
        <Image
          src={profile.imageUrl}
          alt={`${profile.name} 프로필 사진`}
          width={112}
          height={112}
          priority
          unoptimized
          className="h-28 w-28 rounded-full object-cover"
        />
      </div>
      <h1 className="mt-6 text-2xl font-bold tracking-tight">{profile.name}</h1>
      <p className="mt-2 max-w-xs text-balance text-[15px] leading-relaxed text-[var(--muted)]">
        {profile.bio}
      </p>
    </header>
  );
}

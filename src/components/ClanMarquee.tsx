import Image from "next/image";

const items = Array.from({ length: 10 }, (_, index) => index);

export function ClanMarquee() {
  return (
    <div className="clan-marquee overflow-hidden whitespace-nowrap text-white">
      <div className="clan-marquee-track flex items-center">
        {[...items, ...items].map((_, index) => (
          <div key={index} className="clan-marquee-item">
            <span className="clan-marquee-text">Fire Remnant Clan</span>
            <span className="clan-marquee-text">Preserved by Grace • Ignited by Fire • United in Purpose</span>
            <Image
              src="/brand/fire-remnant-clan-logo.png"
              alt=""
              width={40}
              height={40}
              className="clan-marquee-logo object-contain"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

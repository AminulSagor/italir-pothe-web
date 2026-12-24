import Image from "next/image";

/** The whole book cover on a drawn 3D book, turned so the pages show. */
export function BookCover({ priority = false }: { priority?: boolean }) {
  return (
    <div className="mx-auto w-[74%] max-w-[320px] py-6 [perspective:1500px]">
      <div className="relative aspect-[908/1309] [transform-style:preserve-3d] [transform:rotateY(-24deg)]">
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-[3px] bg-[#163A04] shadow-[-24px_34px_50px_rgba(0,0,0,0.42)] [transform:translateZ(-22px)]"
        />
        <span
          aria-hidden="true"
          className="absolute bottom-[4px] right-0 top-[4px] w-[42px] bg-[repeating-linear-gradient(90deg,#FFFFFF_0_2px,#DCDDD6_2px_3px)] [transform:translateX(18px)_rotateY(90deg)]"
        />
        <div className="absolute inset-0 overflow-hidden rounded-[3px] [transform:translateZ(22px)]">
          <Image
            alt="Cover of the Italir Pothe book Italian Bhasha Sohoj Path"
            className="object-cover"
            fill
            priority={priority}
            sizes="320px"
            src="/images/italir-pothe-book-cover-2026.webp"
          />
          <span
            aria-hidden="true"
            className="absolute inset-y-0 left-0 w-[7%] bg-[linear-gradient(90deg,rgba(0,0,0,0.28),rgba(255,255,255,0.12)_55%,rgba(0,0,0,0.16)_75%,transparent)]"
          />
        </div>
      </div>
    </div>
  );
}

"use client";

import { UserButton } from "@clerk/nextjs";
import { ModeToggle } from "@/app/components/mode-toggle";

const UserSection = () => {
  return (
    <div className="pb-3 mt-auto flex items-center flex-col gap-y-4">
      <ModeToggle />
      <UserButton
      afterSignOutUrl="/"
        appearance={{
          elements: {
            avatarBox: "h-12 w-12 rounded-full hover:scale-105 transition" ,

          },
        }}
      />
    </div>
  );
};

export default UserSection;

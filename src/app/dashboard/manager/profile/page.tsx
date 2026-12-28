import { BusinessProfile } from "@/features/profile/BusinessProfile";
import { PersonalProfile } from "@/features/profile/PersonalProfile";

export default function ManagerProfilePage() {
  return (
    <>
      <BusinessProfile />
      <PersonalProfile />
    </>
  );
}
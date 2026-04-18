import Image from "next/image";

export function RMSLogo({ className = "", priority = false }) {
  return (
    <Image
      src="/brand/logo-rms.png"
      alt="Logo Rénovation Multi-Services"
      width={260}
      height={100}
      priority={priority}
      className={className}
    />
  );
}

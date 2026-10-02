"use client";

import { useRouter } from "next/navigation";
import AppHeader from "@/src/components/AppHeader";
import HeroSection from "@/src/components/HeroSection";
import SiteFooter from "@/src/components/SiteFooter";
import { Container } from "@/src/components/HeroSection/HeroSection.styles";


export default function Home() {
  const router = useRouter();

  return (
    <Container>
      <AppHeader
        onTerminalClick={() => router.push("/login")}
        onRegisterClick={() => router.push("/register")}
      />

      <HeroSection onLoginClick={() => router.push("/login")} />

      <SiteFooter />
    </Container>
  );
}
import React from 'react';
import AppHeader from '@/src/components/AppHeader';
import HeroSection from '@/src/components/HeroSection';
import SiteFooter from '@/src/components/SiteFooter';
import { Container } from '@/src/components/HeroSection/HeroSection.styles';
import { DispatcherNetworkProps } from './DispatcherNetwork.types';

export const DispatcherNetwork: React.FC<DispatcherNetworkProps> = ({
  onTerminalClick,
  onRegisterClick,
  onLoginClick,
}) => {
  return (
    <Container>
      <AppHeader
        navigation={[
          {
            id: "terminal",
            label: "TERMINAL",
            onClick: onTerminalClick,
          },
        ]}
        primaryAction={{
          label: "REGISTRAR",
          onClick: onRegisterClick,
        }}
/>
      <HeroSection onLoginClick={onLoginClick}/>
        <SiteFooter/>
      </Container>
  );
};
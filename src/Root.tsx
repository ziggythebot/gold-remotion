import { Composition } from 'remotion';
import { GoldLogo } from './GoldLogo';
import { GoldText } from './GoldText';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="GoldBar"
        component={GoldLogo}
        durationInFrames={300}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="GoldText"
        component={GoldText}
        durationInFrames={300}
        fps={30}
        width={1920}
        height={400}
      />
    </>
  );
};

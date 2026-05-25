import { View } from "react-native";
import type { ViewStyle } from "react-native";
import Svg, { Defs, LinearGradient, Stop, Path, Circle } from "react-native-svg";

const PRIMARY = "#6366f1";
const SECONDARY = "#a855f7";

type StyleProp = ViewStyle | undefined;
type ClassNameProp = string | undefined;

interface DecorativeProps {
  style?: StyleProp;
  className?: ClassNameProp;
}

const viewProps = (props: DecorativeProps) => ({
  style: props.style,
  ...(props.className != null && { className: props.className }),
});

/**
 * Onda suave no topo da tela. Use em posição absoluta no topo para fundo de auth/onboarding.
 */
export function TopWave(props: DecorativeProps) {
  const height = 180;
  return (
    <View {...viewProps(props)} pointerEvents="none">
      <Svg
        width="100%"
        height={height}
        viewBox="0 0 400 180"
        preserveAspectRatio="none"
      >
        <Defs>
          <LinearGradient
            id="topWaveGrad"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <Stop offset="0%" stopColor={PRIMARY} />
            <Stop offset="100%" stopColor={SECONDARY} />
          </LinearGradient>
        </Defs>
        <Path
          d="M0 0h400v180Q300 140 200 180Q100 220 0 180L0 0Z"
          fill="url(#topWaveGrad)"
        />
      </Svg>
    </View>
  );
}

/**
 * Onda suave no rodapé da tela. Use em posição absoluta na parte inferior.
 */
export function BottomWave(props: DecorativeProps) {
  const height = 180;
  return (
    <View {...viewProps(props)} pointerEvents="none">
      <Svg
        width="100%"
        height={height}
        viewBox="0 0 400 180"
        preserveAspectRatio="none"
      >
        <Defs>
          <LinearGradient
            id="bottomWaveGrad"
            x1="0%"
            y1="100%"
            x2="100%"
            y2="0%"
          >
            <Stop offset="0%" stopColor={SECONDARY} />
            <Stop offset="100%" stopColor={PRIMARY} />
          </LinearGradient>
        </Defs>
        <Path
          d="M0 180h400V0Q300 40 200 0Q100 -40 0 0V180Z"
          fill="url(#bottomWaveGrad)"
        />
      </Svg>
    </View>
  );
}

interface DecorativeBlobProps extends DecorativeProps {
  size?: number;
  opacity?: number;
}

/**
 * Forma orgânica (círculo) com opacidade reduzida para colocar atrás de imagens ou textos.
 */
export function DecorativeBlob({
  size = 200,
  opacity = 0.25,
  ...rest
}: DecorativeBlobProps) {
  const r = size / 2;
  return (
    <View {...viewProps(rest)} pointerEvents="none">
      <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <Defs>
          <LinearGradient
            id="blobGrad"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <Stop offset="0%" stopColor={PRIMARY} />
            <Stop offset="100%" stopColor={SECONDARY} />
          </LinearGradient>
        </Defs>
        <Circle
          cx={r}
          cy={r}
          r={r}
          fill="url(#blobGrad)"
          opacity={opacity}
        />
      </Svg>
    </View>
  );
}
